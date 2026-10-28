/**
 * CMS page queries. Port of kpfw PageController and trunk Admin/Pages.aspx (ContentPage).
 */

export interface ContentPage {
	Name: string;
	Url: string;
	Title: string;
	Content: string | null;
}

export interface ContentPageRow extends ContentPage {
	Id: number;
}

/** Url matching is case-insensitive (the column is COLLATE NOCASE). */
export async function getPage(db: D1Database, url: string): Promise<ContentPage | null> {
	return db.prepare("SELECT Name, Url, Title, Content FROM Page WHERE Url = ?").bind(url).first<ContentPage>();
}

export async function listPageUrls(db: D1Database): Promise<string[]> {
	const { results } = await db.prepare("SELECT Url FROM Page ORDER BY Id").all<{ Url: string }>();
	return results.map((r) => r.Url);
}

export async function listPages(db: D1Database): Promise<ContentPageRow[]> {
	const { results } = await db.prepare("SELECT Id, Name, Url, Title, Content FROM Page ORDER BY Name").all<ContentPageRow>();
	return results;
}

export async function getPageById(db: D1Database, id: number): Promise<ContentPageRow | null> {
	return db.prepare("SELECT Id, Name, Url, Title, Content FROM Page WHERE Id = ?").bind(id).first<ContentPageRow>();
}

/** True if another page (not `exceptId`) already uses this URL, ignoring case. */
export async function pageUrlTaken(db: D1Database, url: string, exceptId: number | null): Promise<boolean> {
	const row = await db.prepare("SELECT Id FROM Page WHERE Url = ? AND Id IS NOT ?").bind(url, exceptId).first();
	return row !== null;
}

export async function createPage(db: D1Database, page: ContentPage): Promise<number> {
	const row = await db
		.prepare("INSERT INTO Page (Name, Url, Title, Content) VALUES (?, ?, ?, ?) RETURNING Id")
		.bind(page.Name, page.Url, page.Title, page.Content)
		.first<{ Id: number }>();
	if (!row) throw new Error("Page insert returned no row");
	return row.Id;
}

export async function updatePage(db: D1Database, id: number, page: ContentPage): Promise<boolean> {
	const result = await db
		.prepare("UPDATE Page SET Name = ?, Url = ?, Title = ?, Content = ? WHERE Id = ?")
		.bind(page.Name, page.Url, page.Title, page.Content, id)
		.run();
	return result.meta.changes > 0;
}
