/**
 * Contact page, ported from kpfw Views/Contact/Index.cshtml, Views/Partials/ContactForm.cshtml and ContactController.
 * Bot checks: Turnstile (replacing reCAPTCHA v3) and the trunk site's hidden "ContactReason" honeypot field.
 */

import { renderLayout } from "../layout";
import { escapeHtml, htmlResponse } from "../html";
import { nl2br } from "../markdown";
import { sendEmail, FROM_ADDRESS, STAFF_ADDRESS } from "../email";
import { turnstileScript, turnstileWidget, verifyTurnstile } from "../turnstile";
import { redirect } from "../redirects";

export interface ContactForm {
	Name: string;
	Email: string;
	Subject: string;
	Message: string;
}

const MAX_LENGTHS: Record<keyof ContactForm, number> = { Name: 100, Email: 254, Subject: 200, Message: 10000 };
const EMPTY_FORM: ContactForm = { Name: "", Email: "", Subject: "", Message: "" };

function renderContactPage(env: Env, options: { sent?: boolean; form?: ContactForm; errors?: string[] } = {}): string {
	const form = options.form ?? EMPTY_FORM;
	const errors = options.errors ?? [];
	const value = (field: keyof ContactForm) => escapeHtml(form[field]);

	const content = options.sent
		? `
		<div class="inner cf">
			<p>Thank you for contacting us! We will try to get back to you as soon as possible!</p>
		</div>`
		: `
		<div class="contact-content">
			<h1>Contact Us</h1>
			<p>Yo! Question? Comment? Something we can do better? Drop us a line and let us know!</p>
			<p>Just as a friendly reminder, we do not represent The Walt Disney Company and we have no influence there. We can't help you with getting <i>Kim Possible</i> in your country, for example. If you want to get a hold of Disney, we recommend you check out <a href="http://www.savedisneyshows.org/help.php" target="_blank">Save Disney Shows</a>. They have all the information you need!</p>
		</div>
		<div class="contact-form">
			<form action="/Contact" method="post" id="contactForm">
				${errors.length ? `<div class="error validation-summary-errors"><ul>${errors.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}</ul></div>` : ""}
				<div class="item">
					<label for="Name">Name: <span class="req">Required</span></label>
					<input id="Name" name="Name" type="text" maxlength="${MAX_LENGTHS.Name}" required value="${value("Name")}" />
				</div>
				<div class="item">
					<label for="Email">Email: <span class="req">Required</span></label>
					<input id="Email" name="Email" type="email" maxlength="${MAX_LENGTHS.Email}" required value="${value("Email")}" />
				</div>
				<div class="item">
					<label for="Subject">Subject: <span class="req">Required</span></label>
					<input id="Subject" name="Subject" type="text" maxlength="${MAX_LENGTHS.Subject}" required value="${value("Subject")}" />
				</div>
				<div class="item">
					<label for="Message">Message: <span class="req">Required</span></label>
					<textarea id="Message" name="Message" maxlength="${MAX_LENGTHS.Message}" required>${value("Message")}</textarea>
				</div>
				<p style="display: none;">
					<label for="ContactReason">Leave this field empty</label>
					<input id="ContactReason" name="ContactReason" type="text" tabindex="-1" autocomplete="off" />
				</p>
				${turnstileWidget(env)}
				<div class="actions r">
					<input type="submit" value="Submit" />
				</div>
			</form>
		</div>`;

	return renderLayout({
		title: "Contact Us",
		body: `
<div class="interior cf" id="content">
	<div class="inner cf">
		${content}
	</div>
</div>`,
		scripts: options.sent ? "" : turnstileScript,
	});
}

export function contactPageResponse(env: Env, url: URL): Response {
	return htmlResponse(renderContactPage(env, { sent: url.searchParams.has("sent") }), 200, "no-store");
}

function validate(form: ContactForm): string[] {
	const errors: string[] = [];
	for (const field of Object.keys(MAX_LENGTHS) as (keyof ContactForm)[]) {
		if (!form[field].trim()) errors.push(`The ${field} field is required.`);
		else if (form[field].length > MAX_LENGTHS[field]) errors.push(`The ${field} field must be ${MAX_LENGTHS[field]} characters or fewer.`);
	}
	if (form.Email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.Email.trim())) {
		errors.push("Please enter a valid email address.");
	}
	return errors;
}

/** Same layout as the legacy GetBody, with every user value escaped. */
function emailBody(form: ContactForm): string {
	return (
		`<p><strong>Name:</strong> ${escapeHtml(form.Name)}<br />` +
		`<strong>Email:</strong> ${escapeHtml(form.Email)}<br />` +
		`<strong>Message:</strong><br />${nl2br(escapeHtml(form.Message.replace(/\r?\n/g, "\r\n")))}</p><br /><br />` +
		`--<br />KPFW Staff<br />${STAFF_ADDRESS}`
	);
}

export async function handleContactPost(request: Request, env: Env, url: URL): Promise<Response> {
	// Reject cross-site posts. Browsers send Origin on form POSTs.
	const origin = request.headers.get("Origin");
	if (origin && origin !== url.origin) return new Response("Forbidden", { status: 403 });

	const data = await request.formData();
	const field = (name: string) => {
		const v = data.get(name);
		return typeof v === "string" ? v : "";
	};
	const form: ContactForm = { Name: field("Name"), Email: field("Email").trim(), Subject: field("Subject"), Message: field("Message") };

	// Honeypot filled in: act as if it worked, so bots learn nothing (trunk Contact.aspx did the same).
	if (field("ContactReason")) return redirect(url, "/Contact?sent=1", 303);

	const errors = validate(form);
	if (errors.length) return htmlResponse(renderContactPage(env, { form, errors }), 400, "no-store");

	const human = await verifyTurnstile(env, field("cf-turnstile-response"), request.headers.get("CF-Connecting-IP"));
	if (!human) return htmlResponse(renderContactPage(env, { form, errors: ["Could not validate as human. Please try again."] }), 400, "no-store");

	try {
		await sendEmail(env, { to: STAFF_ADDRESS, replyTo: form.Email, subject: `[KPFanWorld] ${form.Subject}`, html: emailBody(form) });
	} catch (error) {
		console.error("Contact email failed:", error);
		return htmlResponse(
			renderContactPage(env, { form, errors: [`Sorry, we couldn't send your message. Please try again later, or email us at ${FROM_ADDRESS}.`] }),
			502,
			"no-store"
		);
	}

	// Post/redirect/get, so a refresh doesn't resend the message.
	return redirect(url, "/Contact?sent=1", 303);
}
