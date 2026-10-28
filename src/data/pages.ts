/**
 * CMS page queries. Port of kpfw PageController.
 */

export interface ContentPage {
	Name: string;
	Url: string;
	Title: string;
	Content: string | null;
}

/** Url matching is case-insensitive (the column is COLLATE NOCASE). */
export async function getPage(db: D1Database, url: string): Promise<ContentPage | null> {
	return db.prepare("SELECT Name, Url, Title, Content FROM Page WHERE Url = ?").bind(url).first<ContentPage>();
}

export async function listPageUrls(db: D1Database): Promise<string[]> {
	const { results } = await db.prepare("SELECT Url FROM Page ORDER BY Id").all<{ Url: string }>();
	return results.map((r) => r.Url);
}
