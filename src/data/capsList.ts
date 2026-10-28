/**
 * Screencap catalogue, ported from kpfw Models/EpCapsList.cs.
 * Images live on the CDN at caps/{cdnPath}/Image{N}.jpg and caps/{cdnPath}/thumbs/Image{N}_thumb.jpg.
 */

export interface CapsEpisode {
	title: string;
	urlLabel: string;
	cdnPath: string;
	count: number;
}

export const season1: CapsEpisode[] = [
	{ title: "Crush", urlLabel: "crush", cdnPath: "Crush", count: 1258 },
	{ title: "Sink Or Swim", urlLabel: "sink-or-swim", cdnPath: "Sink Or Swim", count: 1265 },
	{ title: "The New Ron", urlLabel: "the-new-ron", cdnPath: "The New Ron", count: 1258 },
	{ title: "Tick Tick Tick", urlLabel: "tick-tick-tick", cdnPath: "Tick Tick Tick", count: 1261 },
	{ title: "Downhill", urlLabel: "downhill", cdnPath: "Downhill", count: 1265 },
	{ title: "Bueno Nacho", urlLabel: "bueno-nacho", cdnPath: "Bueno Nacho", count: 1264 },
	{ title: "Number One", urlLabel: "number-one", cdnPath: "Number One", count: 1263 },
	{ title: "Mind Games", urlLabel: "mind-games", cdnPath: "Mind Games", count: 1267 },
	{ title: "Attack of the Killer Bebes", urlLabel: "attack-of-the-killer-bebes", cdnPath: "Attack of the Killer Bebes", count: 1259 },
	{ title: "Royal Pain", urlLabel: "royal-pain", cdnPath: "Royal Pain", count: 1264 },
	{ title: "Coach Possible", urlLabel: "coach-possible", cdnPath: "Coach possible", count: 1264 },
	{ title: "Pain King vs. Cleopatra", urlLabel: "pain-king-vs-cleopatra", cdnPath: "Pain King vs Cleopatra", count: 1265 },
	{ title: "Monkey Fist Strikes", urlLabel: "monkey-fist-strikes", cdnPath: "Monkey Fist Strikes", count: 1261 },
	{ title: "October 31st", urlLabel: "october-31st", cdnPath: "October 31st", count: 1260 },
	{ title: "All the News", urlLabel: "all-the-news", cdnPath: "All the News", count: 1263 },
	{ title: "Kimitation Nation", urlLabel: "kimitation-nation", cdnPath: "Kimitation Nation", count: 1260 },
	{ title: "The Twin Factor", urlLabel: "the-twin-factor", cdnPath: "The Twin Factor", count: 1261 },
	{ title: "Animal Attraction", urlLabel: "animal-attraction", cdnPath: "Animal Attraction", count: 1259 },
	{ title: "Monkey Ninjas in Space", urlLabel: "monkey-ninjas-in-space", cdnPath: "Monkey Ninjas In Space", count: 1261 },
	{ title: "Ron the Man", urlLabel: "ron-the-man", cdnPath: "Ron the Man", count: 1258 },
	{ title: "Low Budget", urlLabel: "low-budget", cdnPath: "Low Budget", count: 1259 },
];

export const season2: CapsEpisode[] = [
	{ title: "Naked Genius", urlLabel: "naked-genius", cdnPath: "Naked Genius", count: 1255 },
	{ title: "Grudge Match", urlLabel: "grudge-match", cdnPath: "Grudge Match", count: 1262 },
	{ title: "Two to Tutor", urlLabel: "two-to-tutor", cdnPath: "Two to Tutor", count: 1259 },
	{ title: "The Ron Factor", urlLabel: "the-ron-factor", cdnPath: "The Ron Factor", count: 1266 },
	{ title: "Car Trouble", urlLabel: "car-trouble", cdnPath: "Car Trouble", count: 1260 },
	{ title: "Rufus in Show", urlLabel: "rufus-in-show", cdnPath: "Rufus in Show", count: 627 },
	{ title: "Adventures in Rufus-Sitting", urlLabel: "adventures-in-rufus-sitting", cdnPath: "Adventures in Rufus-Sitting", count: 627 },
	{ title: "Job Unfair", urlLabel: "job-unfair", cdnPath: "Job Unfair", count: 1265 },
	{ title: "The Golden Years", urlLabel: "the-golden-years", cdnPath: "The Golden Years", count: 1267 },
	{ title: "Vir-Tu-Ron", urlLabel: "vir-tu-ron", cdnPath: "Virtu-Ron", count: 1264 },
	{ title: "The Fearless Ferret", urlLabel: "the-fearless-ferret", cdnPath: "The Fearless Ferret", count: 1263 },
	{ title: "Exchange", urlLabel: "exchange", cdnPath: "Exchange", count: 1265 },
	{ title: "Rufus vs. Commodore Puddles", urlLabel: "rufus-vs-commodore-puddles", cdnPath: "Rufus vs Commodore Puddles", count: 630 },
	{ title: "Day of the Snowmen", urlLabel: "day-of-the-snowmen", cdnPath: "Day of the Snowmen", count: 630 },
	{ title: "A Sitch in Time: Present (1)", urlLabel: "a-sitch-in-time-present-1", cdnPath: "ASiT 1 Present", count: 1269 },
	{ title: "A Sitch in Time: Past (2)", urlLabel: "a-sitch-in-time-past-2", cdnPath: "ASiT 2 Past", count: 1268 },
	{ title: "A Sitch in Time: Future (3)", urlLabel: "a-sitch-in-time-future-3", cdnPath: "ASiT 3 Future", count: 1271 },
	{ title: "A Very Possible Christmas", urlLabel: "a-very-possible-christmas", cdnPath: "A Very Possible Christmas", count: 1265 },
	{ title: "Queen Bebe", urlLabel: "queen-bebe", cdnPath: "Queen Bebe", count: 1267 },
	{ title: "Hidden Talent", urlLabel: "hidden-talent", cdnPath: "Hidden Talent", count: 1267 },
	{ title: "Return to Camp Wannaweep", urlLabel: "return-to-camp-wannaweep", cdnPath: "Return to Camp Wannaweep", count: 1270 },
	{ title: "Go Team Go", urlLabel: "go-team-go", cdnPath: "Go Team Go", count: 1267 },
	{ title: "The Full Monkey", urlLabel: "the-full-monkey", cdnPath: "The Full Monkey", count: 1268 },
	{ title: "Blush", urlLabel: "blush", cdnPath: "Blush", count: 1269 },
	{ title: "Partners", urlLabel: "partners", cdnPath: "Partners", count: 1258 },
	{ title: "Oh Boyz", urlLabel: "oh-boyz", cdnPath: "Oh Boyz", count: 1267 },
	{ title: "Sick Day", urlLabel: "sick-day", cdnPath: "Sick Day", count: 630 },
	{ title: "The Truth Hurts", urlLabel: "the-truth-hurts", cdnPath: "Truth Hurts", count: 630 },
	{ title: "Mother's Day", urlLabel: "mothers-day", cdnPath: "Mothers day", count: 1269 },
	{ title: "Motor Ed", urlLabel: "motor-ed", cdnPath: "Motor Ed", count: 1262 },
	{ title: "Ron Millionaire", urlLabel: "ron-millionaire", cdnPath: "Ron Millionaire", count: 1266 },
	{ title: "Triple S", urlLabel: "triple-s", cdnPath: "Triple S", count: 1269 },
	{ title: "Rewriting History", urlLabel: "rewriting-history", cdnPath: "Rewriting History", count: 1258 },
	{ title: "Showdown at the Crooked D", urlLabel: "showdown-at-the-crooked-d", cdnPath: "Showdown at the Crooked D", count: 1266 },
];

export const season3: CapsEpisode[] = [
	{ title: "Steal Wheels", urlLabel: "steal-wheels", cdnPath: "Steal Wheels", count: 1258 },
	{ title: "Emotion Sickness", urlLabel: "emotion-sickness", cdnPath: "Emotion Sickness", count: 1269 },
	{ title: "Bonding", urlLabel: "bonding", cdnPath: "Bonding", count: 1268 },
	{ title: "Bad Boy", urlLabel: "bad-boy", cdnPath: "Bad Boy", count: 1261 },
	{ title: "Dimension Twist", urlLabel: "dimension-twist", cdnPath: "Dimension Twist", count: 1255 },
	{ title: "Overdue", urlLabel: "overdue", cdnPath: "Overdue", count: 629 },
	{ title: "Roachie", urlLabel: "roachie", cdnPath: "Roachie", count: 631 },
	{ title: "Rappin' Drakken", urlLabel: "rappin-drakken", cdnPath: "Rappin Drakken", count: 1265 },
	{ title: "Team Impossible", urlLabel: "team-impossible", cdnPath: "Team Impossible", count: 1266 },
	{ title: "Gorilla Fist", urlLabel: "gorilla-fist", cdnPath: "Gorilla Fist", count: 1272 },
	{ title: "And The Molerat Will Be CGI...", urlLabel: "and-the-molerat-will-be-cgi", cdnPath: "And the Molerat Will Be CGI", count: 1264 },
];

export const season4: CapsEpisode[] = [
	{ title: "Ill-Suited", urlLabel: "ill-suited", cdnPath: "Ill-Suited", count: 1284 },
	{ title: "Car Alarm", urlLabel: "car-alarm", cdnPath: "Car Alarm", count: 1278 },
	{ title: "Trading Faces", urlLabel: "trading-faces", cdnPath: "Trading faces", count: 1282 },
	{ title: "The Big Job", urlLabel: "the-big-job", cdnPath: "The Big Job", count: 1282 },
	{ title: "Mad Dogs and Aliens", urlLabel: "mad-dogs-and-aliens", cdnPath: "Mad Dogs and Aliens", count: 1282 },
	{ title: "Nursery Crimes", urlLabel: "nursery-crimes", cdnPath: "Nusery Crimes", count: 661 },
	{ title: "The Cupid Effect", urlLabel: "the-cupid-effect", cdnPath: "The Cupid Effect", count: 1282 },
	{ title: "Clothes Minded", urlLabel: "clothes-minded", cdnPath: "Clothes Minded", count: 1288 },
	{ title: "Fashion Victim", urlLabel: "fashion-victim", cdnPath: "Fashion Victim", count: 1280 },
	{ title: "Odds Man In", urlLabel: "odds-man-in", cdnPath: "Odds Man In", count: 1276 },
	{ title: "Grande Size Me", urlLabel: "grande-size-me", cdnPath: "Grande Size Me", count: 1286 },
	{ title: "Big Bother", urlLabel: "big-bother", cdnPath: "Big Bother", count: 1283 },
	{ title: "Clean Slate", urlLabel: "clean-slate", cdnPath: "Clean Slate", count: 1274 },
	{ title: "Mathter and Fervent", urlLabel: "mathter-and-fervent", cdnPath: "Mathter and Fervent", count: 1290 },
	{ title: "Homecoming Upset", urlLabel: "homecoming-upset", cdnPath: "Homecoming Upset", count: 1279 },
	{ title: "The Mentor of Our Discontent", urlLabel: "mentor-of-our-discontent", cdnPath: "The Mentor of Our Discontent", count: 1290 },
	{ title: "Cap'n Drakken", urlLabel: "capn-drakken", cdnPath: "Capn Drakken", count: 1286 },
	{ title: "Stop Team Go", urlLabel: "stop-team-go", cdnPath: "Stop Team Go", count: 1279 },
	{ title: "Larry's Birthday", urlLabel: "larrys-birthday", cdnPath: "Larrys Birthday", count: 1275 },
	{ title: "Oh No! Yono!", urlLabel: "oh-no-yono", cdnPath: "Oh No Yono", count: 1278 },
	{ title: "Chasing Rufus", urlLabel: "chasing-rufus", cdnPath: "Chasing Rufus", count: 619 },
	{ title: "Graduation Part 1", urlLabel: "graduation-pt-1", cdnPath: "Graduation Pt 1", count: 1272 },
	{ title: "Graduation Part 2", urlLabel: "graduation-pt-2", cdnPath: "Graduation Pt 2", count: 1276 },
];

export const movies: CapsEpisode[] = [
	{ title: "A Sitch in Time", urlLabel: "a-sitch-in-time", cdnPath: "A Sitch in Time", count: 3795 },
	{ title: "So the Drama", urlLabel: "so-the-drama", cdnPath: "std", count: 2700 },
	{ title: "Kim Possible (2019)", urlLabel: "kim-possible-2019", cdnPath: "Kim Possible 2019", count: 5117 },
];

export const misc: CapsEpisode[] = [
	{ title: "Lilo and Stitch: Rufus", urlLabel: "ls-rufus", cdnPath: "LS Rufus", count: 1256 },
	{ title: "Chibiverse: Dr. Doof's Lab", urlLabel: "chibiverse-dr-doofs-lab", cdnPath: "Chibiverse Dr Doofs Lab", count: 440 },
	{ title: "Opening", urlLabel: "opening", cdnPath: "Opening", count: 266 },
	{ title: "Season 4 Opening", urlLabel: "season-4-opening", cdnPath: "S4 Opening", count: 284 },
	{ title: "Half Opening", urlLabel: "half-opening", cdnPath: "Half Opening", count: 45 },
	{ title: "The Secret Files", urlLabel: "the-secret-files", cdnPath: "The Secret Files", count: 1062 },
	{ title: "The Secret Files: Wacko Bad Guys", urlLabel: "the-secret-files-wacko-bad-guys", cdnPath: "misc/TSF-WackoBadGuys", count: 80 },
	{ title: "Could it Be", urlLabel: "could-it-be", cdnPath: "misc/cib", count: 247 },
	{ title: "Get Your Shine On", urlLabel: "get-your-shine-on", cdnPath: "misc/gyso", count: 188 },
	{ title: "It's Just You", urlLabel: "its-just-you", cdnPath: "misc/ItsJustYou", count: 349 },
	{ title: "Say the Word", urlLabel: "say-the-word", cdnPath: "misc/STW", count: 329 },
	{ title: "The Naked Mole Rap", urlLabel: "the-naked-mole-rap", cdnPath: "misc/nmr", count: 237 },
	{ title: "So the Drama Deleted Scenes", urlLabel: "so-the-drama-deleted-scenes", cdnPath: "misc/StD-DeletedScenes", count: 120 },
	{ title: "Kim Possible Ad (from The Secret Files)", urlLabel: "kim-possible-tv-ad", cdnPath: "misc/KP-Ad-TSF", count: 60 },
	{ title: "The Villain Files Opening", urlLabel: "the-villain-files-opening", cdnPath: "misc/TVF_Opening", count: 181 },
	{ title: "The Villain Files: Villain Party", urlLabel: "the-villain-files-villain-party", cdnPath: "misc/TVF-VillainParty", count: 115 },
	{ title: "Tick Tick Tick Additional", urlLabel: "tick-tick-tick-additional", cdnPath: "misc/tick-tick-tick", count: 256 },
	{ title: "Rappin' Drakken Additional", urlLabel: "rappin-drakken-additional", cdnPath: "misc/rappin-drakken", count: 1 },
	{ title: "Other (Memes, etc)", urlLabel: "other-memes-etc", cdnPath: "other", count: 39 },
];

export const capsSections = [
	{ name: "Season 1", episodes: season1 },
	{ name: "Season 2", episodes: season2 },
	{ name: "Season 3", episodes: season3 },
	{ name: "Season 4", episodes: season4 },
	{ name: "Movies", episodes: movies },
	{ name: "Miscellaneous", episodes: misc },
];

const byUrlLabel = new Map<string, CapsEpisode>(capsSections.flatMap((s) => s.episodes.map((e) => [e.urlLabel, e] as const)));

export function findCapsEpisode(urlLabel: string): CapsEpisode | undefined {
	return byUrlLabel.get(urlLabel);
}

/** Slugs whose image files use 3-digit numbering (kpfw Services/CDNService.cs). */
export const threeDigitSlugs = [
	"the-secret-files-wacko-bad-guys", "could-it-be", "get-your-shine-on", "its-just-you", "say-the-word", "the-naked-mole-rap",
	"so-the-drama-deleted-scenes", "kim-possible-tv-ad", "the-villain-files-opening", "the-villain-files-villain-party", "rufus-vs-commodore-puddles", "day-of-the-snowmen",
];
