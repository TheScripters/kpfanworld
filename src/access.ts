/**
 * Cloudflare Access check for /Admin. Access blocks unauthenticated requests at the edge; the Worker
 * also verifies the Access JWT so the admin pages stay closed if Access is misconfigured or the
 * Worker is reached another way (e.g. workers.dev).
 * See https://developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/validating-json/
 */

export interface AccessIdentity {
	email: string;
}

interface Jwk extends JsonWebKey {
	kid: string;
}

const CERTS_TTL_MS = 60 * 60 * 1000;
let certsCache: { teamDomain: string; keys: Jwk[]; fetchedAt: number } | null = null;

function base64UrlDecode(value: string): Uint8Array {
	const base64 = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
	return Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
}

function decodeJson<T>(value: string): T {
	return JSON.parse(new TextDecoder().decode(base64UrlDecode(value))) as T;
}

async function getSigningKeys(teamDomain: string, forceRefresh: boolean): Promise<Jwk[]> {
	if (!forceRefresh && certsCache?.teamDomain === teamDomain && Date.now() - certsCache.fetchedAt < CERTS_TTL_MS) {
		return certsCache.keys;
	}
	const response = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`);
	if (!response.ok) throw new Error(`Access certs request failed: ${response.status}`);
	const { keys } = await response.json<{ keys: Jwk[] }>();
	certsCache = { teamDomain, keys, fetchedAt: Date.now() };
	return keys;
}

/** Verifies an Access JWT and returns the user's email, or null if the token is not valid for this app. */
export async function verifyAccessJwt(token: string, teamDomain: string, audience: string): Promise<AccessIdentity | null> {
	const parts = token.split(".");
	if (parts.length !== 3) return null;
	const [encodedHeader, encodedPayload, encodedSignature] = parts;

	let header: { alg?: string; kid?: string };
	let payload: { aud?: string | string[]; iss?: string; exp?: number; nbf?: number; email?: string };
	try {
		header = decodeJson(encodedHeader);
		payload = decodeJson(encodedPayload);
	} catch {
		return null;
	}
	if (header.alg !== "RS256" || !header.kid) return null;

	// Refetch once if the key isn't known yet (Access rotates keys).
	let jwk = (await getSigningKeys(teamDomain, false)).find((k) => k.kid === header.kid);
	if (!jwk) jwk = (await getSigningKeys(teamDomain, true)).find((k) => k.kid === header.kid);
	if (!jwk) return null;

	const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
	const valid = await crypto.subtle.verify(
		"RSASSA-PKCS1-v1_5",
		key,
		base64UrlDecode(encodedSignature),
		new TextEncoder().encode(`${encodedHeader}.${encodedPayload}`)
	);
	if (!valid) return null;

	const now = Math.floor(Date.now() / 1000);
	const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
	if (!audiences.includes(audience)) return null;
	if (payload.iss !== `https://${teamDomain}`) return null;
	if (!payload.exp || payload.exp < now) return null;
	if (payload.nbf && payload.nbf > now + 60) return null;
	if (!payload.email) return null;

	return { email: payload.email };
}

function cookieValue(request: Request, name: string): string | null {
	const cookies = request.headers.get("Cookie") ?? "";
	for (const part of cookies.split(";")) {
		const [key, ...rest] = part.trim().split("=");
		if (key === name) return rest.join("=");
	}
	return null;
}

/**
 * Returns the signed-in admin, or a 403 response.
 * ADMIN_AUTH=dev (local .dev.vars only) skips the check and signs in as dev@localhost.
 */
export async function requireAdmin(request: Request, env: Env): Promise<AccessIdentity | Response> {
	const forbidden = () => new Response("Forbidden", { status: 403, headers: { "cache-control": "no-store" } });

	if (env.ADMIN_AUTH === "dev") return { email: "dev@localhost" };

	const teamDomain = env.ACCESS_TEAM_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/+$/, "");
	if (!teamDomain || !env.ACCESS_AUD) {
		console.error("ACCESS_TEAM_DOMAIN or ACCESS_AUD is not configured; admin is locked.");
		return forbidden();
	}

	const token = request.headers.get("Cf-Access-Jwt-Assertion") ?? cookieValue(request, "CF_Authorization");
	if (!token) return forbidden();

	try {
		return (await verifyAccessJwt(token, teamDomain, env.ACCESS_AUD)) ?? forbidden();
	} catch (error) {
		console.error("Access JWT check failed:", error);
		return forbidden();
	}
}
