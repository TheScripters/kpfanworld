/**
 * Episode guide queries. Port of the data access in kpfw EpisodeController and EpisodeViewModel.
 */

export interface Episode {
	Id: number;
	Number: number;
	Title: string;
	UrlLabel: string;
	Description: string;
	AirDate: string;
	ProductionNumber: string;
	Studio: string | null;
	Writer: string | null;
	Director: string | null;
	Producer: string | null;
	ExecutiveProducer: string | null;
	Stars: string | null;
	GuestStars: string | null;
	Transcript: string | null;
}

export type EpisodeSummary = Pick<Episode, "Id" | "Number" | "Title" | "UrlLabel" | "AirDate" | "ProductionNumber"> & {
	HasTranscript: number;
};

export interface EpisodeExtras {
	notes: string[];
	quotes: string[];
	goofs: string[];
	culturals: string[];
}

/** Season is the first character of the production number, e.g. "1-1, 113" is season 1. */
export function seasonOf(productionNumber: string): number {
	return Number(productionNumber.charAt(0));
}

/** Splits a comma-separated crew/cast column, trimming and dropping empty entries. */
export function splitNames(value: string | null): string[] {
	return (value ?? "")
		.split(",")
		.map((s) => s.trim())
		.filter((s) => s.length > 0);
}

export async function listEpisodes(db: D1Database): Promise<EpisodeSummary[]> {
	const { results } = await db
		.prepare(
			`SELECT Id, Number, Title, UrlLabel, AirDate, ProductionNumber,
				(Transcript IS NOT NULL AND trim(Transcript) <> '') AS HasTranscript
			FROM Episode ORDER BY Id`
		)
		.all<EpisodeSummary>();
	return results;
}

export async function getEpisodeByUrlLabel(db: D1Database, urlLabel: string): Promise<Episode | null> {
	return db
		.prepare(
			`SELECT Id, Number, Title, UrlLabel, Description, AirDate, ProductionNumber, Studio, Writer, Director,
				Producer, ExecutiveProducer, Stars, GuestStars, Transcript
			FROM Episode WHERE UrlLabel = ? ORDER BY Id LIMIT 1`
		)
		.bind(urlLabel)
		.first<Episode>();
}

export async function getEpisodeUrlLabelById(db: D1Database, id: number): Promise<string | null> {
	return db.prepare("SELECT UrlLabel FROM Episode WHERE Id = ?").bind(id).first<string>("UrlLabel");
}

export async function getEpisodeDescription(db: D1Database, urlLabel: string): Promise<string | null> {
	return db.prepare("SELECT Description FROM Episode WHERE UrlLabel = ? ORDER BY Id LIMIT 1").bind(urlLabel).first<string>("Description");
}

/** Notes, quotes, goofs and cultural references for one episode, in one round trip. */
export async function getEpisodeExtras(db: D1Database, episodeId: number): Promise<EpisodeExtras> {
	const [notes, quotes, goofs, culturals] = await db.batch<{ Text: string | null }>([
		db.prepare("SELECT NoteText AS Text FROM Note WHERE EpisodeId = ? ORDER BY Id").bind(episodeId),
		db.prepare("SELECT QuoteText AS Text FROM Quote WHERE EpisodeId = ? ORDER BY Id").bind(episodeId),
		db.prepare("SELECT GoofText AS Text FROM Goof WHERE EpisodeId = ? ORDER BY Id").bind(episodeId),
		db.prepare("SELECT CulturalText AS Text FROM Cultural WHERE EpisodeId = ? ORDER BY Id").bind(episodeId),
	]);
	const texts = (r: D1Result<{ Text: string | null }>) => r.results.map((row) => row.Text ?? "");
	return { notes: texts(notes), quotes: texts(quotes), goofs: texts(goofs), culturals: texts(culturals) };
}

/** Crew name (lowercased, matching SQL Server's case-insensitive lookup) to IMDb name ID. */
export async function getCrewLinks(db: D1Database): Promise<Map<string, string>> {
	const { results } = await db.prepare("SELECT CrewName, ImdbNameID FROM CrewLink ORDER BY Id").all<{ CrewName: string; ImdbNameID: string }>();
	const links = new Map<string, string>();
	for (const row of results) {
		const key = row.CrewName.toLowerCase();
		if (!links.has(key)) links.set(key, row.ImdbNameID);
	}
	return links;
}
