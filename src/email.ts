/**
 * Email through Amazon SES (v2 HTTPS API), replacing kpfw Services/Notification.cs.
 * Same sender, return path and region as the legacy site.
 */

import { AwsClient } from "aws4fetch";

const SES_ENDPOINT = "https://email.us-west-2.amazonaws.com/v2/email/outbound-emails";
export const FROM_ADDRESS = "contact@kpfanworld.com";
export const STAFF_ADDRESS = "staff@kpfanworld.com";

export interface EmailMessage {
	to: string;
	subject: string;
	html?: string;
	text?: string;
	replyTo?: string;
}

/** Header values must not contain line breaks. */
function singleLine(value: string): string {
	return value.replace(/[\r\n]+/g, " ").trim();
}

/** Sends one email. Throws if SES rejects it or credentials are missing (unless EMAIL_MODE is "log"). */
export async function sendEmail(env: Env, message: EmailMessage): Promise<void> {
	const subject = singleLine(message.subject);

	if (env.EMAIL_MODE === "log") {
		console.log("[email:log]", JSON.stringify({ ...message, subject }));
		return;
	}
	if (!env.SES_ACCESS_KEY_ID || !env.SES_SECRET_ACCESS_KEY) {
		throw new Error("SES credentials are not configured");
	}

	const body: Record<string, { Data: string; Charset: string }> = {};
	if (message.html) body.Html = { Data: message.html, Charset: "UTF-8" };
	if (message.text) body.Text = { Data: message.text, Charset: "UTF-8" };

	const aws = new AwsClient({
		accessKeyId: env.SES_ACCESS_KEY_ID,
		secretAccessKey: env.SES_SECRET_ACCESS_KEY,
		service: "ses",
		region: "us-west-2",
	});
	const response = await aws.fetch(SES_ENDPOINT, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({
			FromEmailAddress: FROM_ADDRESS,
			FeedbackForwardingEmailAddress: STAFF_ADDRESS,
			Destination: { ToAddresses: [message.to] },
			ReplyToAddresses: message.replyTo ? [singleLine(message.replyTo)] : undefined,
			Content: { Simple: { Subject: { Data: subject, Charset: "UTF-8" }, Body: body } },
		}),
	});
	if (!response.ok) {
		throw new Error(`SES send failed: ${response.status} ${await response.text()}`);
	}
}
