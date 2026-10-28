/**
 * Emails staff when a request fails with a 500. Port of Notification.SendError / GetFullError (kpfw)
 * and Application_Error (trunk).
 */

import { sendEmail, STAFF_ADDRESS } from "./email";

/** At most one report per isolate per interval, so an outage doesn't flood the inbox. */
const MIN_INTERVAL_MS = 60_000;
let lastSent = 0;

const REDACTED_HEADERS = new Set(["cookie", "authorization", "cf-access-jwt-assertion"]);

/**
 * @param postedData A clone of the request taken before handling, for POSTs; its form fields go in the report.
 */
export async function sendErrorReport(env: Env, request: Request, error: unknown, postedData: Request | null): Promise<void> {
	const now = Date.now();
	if (now - lastSent < MIN_INTERVAL_MS) return;
	lastSent = now;

	try {
		const headers = [...request.headers].map(([k, v]) => `    ${k} = ${REDACTED_HEADERS.has(k) ? "[redacted]" : v}`).join("\n");

		let posted = "";
		if (postedData) {
			try {
				const form = await postedData.formData();
				posted = [...form].map(([k, v]) => `    ${k} = ${typeof v === "string" ? v : "[file]"}`).join("\n");
			} catch {
				posted = "    [not form data]";
			}
		}

		const err = error instanceof Error ? error : new Error(String(error));
		const text = [
			`${err.message}`,
			"",
			"Error Type:  Web Application Error",
			`Client Ip:   ${request.headers.get("CF-Connecting-IP") ?? ""}`,
			`Request Url: ${request.method} ${request.url}`,
			"Headers:",
			headers,
			"Posted Data:",
			posted,
			"Exception:",
			err.stack ?? "",
		].join("\n");

		await sendEmail(env, { to: STAFF_ADDRESS, subject: "[KP Fan World] Web application error", text });
	} catch (sendError) {
		console.error("Error report failed:", sendError);
	}
}
