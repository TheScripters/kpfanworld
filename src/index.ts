import { renderHtml } from "./renderHtml";
import { renderHomePage, render404Page, pageTemplates } from "./pageRenderer";

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		const pathname = url.pathname;

		// Route handling
		try {
			if (pathname === "/" || pathname === "") {
				// Home page
				const html = renderHomePage();
				return new Response(html, {
					headers: {
						"content-type": "text/html; charset=utf-8",
						"cache-control": "public, max-age=3600",
					},
				});
			} else if (pathname === "/api/comments") {
				// API route for comments
				const stmt = env.DB.prepare("SELECT * FROM comments LIMIT 3");
				const { results } = await stmt.all();

				return new Response(JSON.stringify(results), {
					headers: {
						"content-type": "application/json",
						"cache-control": "public, max-age=300",
					},
				});
			} else {
				// 404 Not Found
				return new Response(render404Page(), {
					status: 404,
					headers: {
						"content-type": "text/html; charset=utf-8",
					},
				});
			}
		} catch (error) {
			// Error handling
			console.error("Request error:", error);
			return new Response(pageTemplates.render500Page(error as Error), {
				status: 500,
				headers: {
					"content-type": "text/html; charset=utf-8",
				},
			});
		}
	},
} satisfies ExportedHandler<Env>;
