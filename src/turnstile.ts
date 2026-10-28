/**
 * Cloudflare Turnstile verification. Replaces the reCAPTCHA v3 check in kpfw ContactController.
 */

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export const turnstileScript = `<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>`;

/** The widget markup, or an empty string if no site key is configured. */
export function turnstileWidget(env: Env): string {
	return env.TURNSTILE_SITE_KEY ? `<div class="cf-turnstile" data-sitekey="${env.TURNSTILE_SITE_KEY}" data-theme="dark"></div>` : "";
}

/** Returns true only when Cloudflare confirms the token. Fails closed if the secret is missing. */
export async function verifyTurnstile(env: Env, token: string, remoteIp: string | null): Promise<boolean> {
	if (!env.TURNSTILE_SECRET_KEY) {
		console.error("TURNSTILE_SECRET_KEY is not configured; rejecting form submission.");
		return false;
	}
	if (!token) return false;

	const form = new FormData();
	form.append("secret", env.TURNSTILE_SECRET_KEY);
	form.append("response", token);
	if (remoteIp) form.append("remoteip", remoteIp);

	const response = await fetch(VERIFY_URL, { method: "POST", body: form });
	if (!response.ok) return false;
	const result = await response.json<{ success: boolean }>();
	return result.success === true;
}
