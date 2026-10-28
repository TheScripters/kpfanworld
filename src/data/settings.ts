/**
 * Key/value site settings (Settings table). Port of the lookups in kpfw DonateController.
 */

export async function getSettings(db: D1Database, names: string[]): Promise<Map<string, string>> {
	const { results } = await db
		.prepare(`SELECT SettingName, SettingValue FROM Settings WHERE SettingName IN (${names.map(() => "?").join(", ")}) ORDER BY Id`)
		.bind(...names)
		.all<{ SettingName: string; SettingValue: string }>();
	const settings = new Map<string, string>();
	for (const row of results) {
		if (!settings.has(row.SettingName)) settings.set(row.SettingName, row.SettingValue);
	}
	return settings;
}
