/**
 * Secrets and vars not covered by `wrangler types`. Set them with `wrangler secret put <NAME>`,
 * or in .dev.vars for local development (see .dev.vars.example).
 */
declare namespace Cloudflare {
	interface Env {
		/** Turnstile widget site key (public). */
		TURNSTILE_SITE_KEY?: string;
		/** Turnstile widget secret key. */
		TURNSTILE_SECRET_KEY?: string;
		/** IAM credentials allowed to call ses:SendEmail in us-west-2. */
		SES_ACCESS_KEY_ID?: string;
		SES_SECRET_ACCESS_KEY?: string;
		/** "log" writes outgoing email to the console instead of sending it. Development only. */
		EMAIL_MODE?: string;
		/** Cloudflare Access team domain, e.g. "example.cloudflareaccess.com". */
		ACCESS_TEAM_DOMAIN?: string;
		/** Application Audience (AUD) tag of the Access application protecting /Admin. */
		ACCESS_AUD?: string;
		/** "dev" skips the Access check for /Admin. Local development only. */
		ADMIN_AUTH?: string;
	}
}
