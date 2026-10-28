/**
 * Timeline queries. Port of kpfw HomeController ("This Day in KP History") and TimelineController.
 */

import type { TimelineItem } from "../pages/home";

export interface TimelineEntry {
	Date: string;
	Message: string;
}

/** Timeline rows whose month and day match `day` (UTC), oldest first. */
export async function getTimelineForDay(db: D1Database, day: Date): Promise<TimelineItem[]> {
	const monthDay = day.toISOString().slice(5, 10);
	const { results } = await db
		.prepare(`SELECT CAST(strftime('%Y', Date) AS INTEGER) AS year, Message AS message FROM Timeline WHERE strftime('%m-%d', Date) = ? ORDER BY Date, Id`)
		.bind(monthDay)
		.all<TimelineItem>();
	return results;
}

export async function listTimeline(db: D1Database): Promise<TimelineEntry[]> {
	const { results } = await db.prepare("SELECT Date, Message FROM Timeline ORDER BY Date, Id").all<TimelineEntry>();
	return results;
}
