/**
 * Minimal router built on URLPattern.
 * Paths match case-insensitively, like the legacy ASP.NET routes.
 */

export interface RouteContext {
	request: Request;
	env: Env;
	ctx: ExecutionContext;
	url: URL;
	params: Record<string, string | undefined>;
}

export type Handler = (context: RouteContext) => Response | Promise<Response>;

interface Route {
	method: string;
	pattern: URLPattern;
	handler: Handler;
}

export class Router {
	private routes: Route[] = [];

	get(path: string, handler: Handler): this {
		return this.on("GET", path, handler);
	}

	post(path: string, handler: Handler): this {
		return this.on("POST", path, handler);
	}

	on(method: string, path: string, handler: Handler): this {
		this.routes.push({ method, pattern: new URLPattern({ pathname: path }, { ignoreCase: true }), handler });
		return this;
	}

	/** Returns null when no route matches. */
	async handle(request: Request, env: Env, ctx: ExecutionContext): Promise<Response | null> {
		const url = new URL(request.url);
		// GET routes also answer HEAD.
		const method = request.method === "HEAD" ? "GET" : request.method;

		for (const route of this.routes) {
			if (route.method !== method) continue;
			const match = route.pattern.exec({ pathname: url.pathname });
			if (match) {
				return route.handler({ request, env, ctx, url, params: match.pathname.groups });
			}
		}
		return null;
	}
}
