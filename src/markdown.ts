/**
 * Markdown rendering for guide, transcript and CMS content.
 * Ports the kpfw Markdig pipeline (UseAdvancedExtensions().UseCaps()) and the Nl2Br helper.
 *
 * Besides GFM, the content relies on these Markdig extensions, reimplemented here:
 * - Generic attributes: `{.class #id key=value}` on its own line before a block, or right after an inline element.
 * - Auto identifiers: headings get an id, e.g. "Staff Information" -> id="staff-information".
 * - Caps: `{episode-slug,N}` screencap links (kpfw Services/Caps.cs).
 */

import { Marked, type TokenizerAndRendererExtension, type Tokens } from "marked";
import { findCapsEpisode } from "./data/capsList";
import { escapeHtml } from "./html";

const CDN = "https://cdn.kpfanworld.com";

interface CapsToken extends Tokens.Generic {
	type: "caps";
	raw: string;
	episode: string;
	number: string;
}

/**
 * Inline `{episode-slug,N}` syntax that links a screencap thumbnail to the full image.
 * Like the original, the closing brace must be followed by whitespace or the end of the text.
 * Unlike the original, an unknown slug renders as plain text instead of disappearing, so typos stay visible.
 */
const capsExtension: TokenizerAndRendererExtension = {
	name: "caps",
	level: "inline",
	start(src) {
		return src.match(/\{[a-z0-9-]+\s*,/)?.index;
	},
	tokenizer(src) {
		const match = /^\{([a-z0-9-]+)\s*,\s*(\d+)\s*\}(?=\s|$)/.exec(src);
		if (match) {
			return { type: "caps", raw: match[0], episode: match[1], number: match[2] } satisfies CapsToken;
		}
		return undefined;
	},
	renderer(token) {
		const { episode, number, raw } = token as CapsToken;
		const ep = findCapsEpisode(episode);
		if (!ep) return escapeHtml(raw);

		const base = `${CDN}/caps/${encodeURI(ep.cdnPath)}`;
		return `<a href="${base}/Image${number}.jpg"><img src="${base}/thumbs/Image${number}_thumb.jpg" /></a>`;
	},
};

// --- Generic attributes ---------------------------------------------------------------------------
// The tokenizers emit <!--attr:N--> markers; the postprocess hook moves the attributes onto the target tag.

const ATTR_ITEM = String.raw`(?:[.#][\w-]+|[\w-]+=(?:"[^"]*"|'[^']*'|[^\s"'}]+))`;
const ATTR_BODY = String.raw`\{\s*(${ATTR_ITEM}(?:\s+${ATTR_ITEM})*)\s*\}`;

interface Attributes {
	classes: string[];
	id?: string;
	other: [string, string][];
}

interface AttrToken extends Tokens.Generic {
	type: "blockAttrs" | "inlineAttrs";
	raw: string;
	index: number;
}

let pendingAttrs: Attributes[] = [];

function parseAttributes(body: string): Attributes {
	const attrs: Attributes = { classes: [], other: [] };
	for (const m of body.matchAll(/([.#])([\w-]+)|([\w-]+)=(?:"([^"]*)"|'([^']*)'|([^\s"'}]+))/g)) {
		if (m[1] === ".") attrs.classes.push(m[2]);
		else if (m[1] === "#") attrs.id = m[2];
		else attrs.other.push([m[3], m[4] ?? m[5] ?? m[6] ?? ""]);
	}
	return attrs;
}

/** Adds attributes to an opening tag's attribute string, merging classes. */
function applyAttributes(existing: string, attrs: Attributes): string {
	let result = existing;
	if (attrs.classes.length) {
		const classMatch = /\sclass="([^"]*)"/.exec(result);
		const classes = escapeHtml(attrs.classes.join(" "));
		result = classMatch ? result.replace(classMatch[0], ` class="${classMatch[1]} ${classes}"`) : `${result} class="${classes}"`;
	}
	if (attrs.id) result += ` id="${escapeHtml(attrs.id)}"`;
	for (const [key, value] of attrs.other) result += ` ${escapeHtml(key)}="${escapeHtml(value)}"`;
	return result;
}

function attrTokenizer(type: AttrToken["type"], pattern: RegExp) {
	return (src: string): AttrToken | undefined => {
		const match = pattern.exec(src);
		if (!match) return undefined;
		pendingAttrs.push(parseAttributes(match[1]));
		return { type, raw: match[0], index: pendingAttrs.length - 1 };
	};
}

const blockAttrsExtension: TokenizerAndRendererExtension = {
	name: "blockAttrs",
	level: "block",
	tokenizer: attrTokenizer("blockAttrs", new RegExp(String.raw`^ {0,3}${ATTR_BODY}[ \t]*(?:\n|$)`)),
	renderer: (token) => `<!--attr:${(token as AttrToken).index}-->`,
};

const inlineAttrsExtension: TokenizerAndRendererExtension = {
	name: "inlineAttrs",
	level: "inline",
	start(src) {
		return new RegExp(ATTR_BODY).exec(src)?.index;
	},
	tokenizer: attrTokenizer("inlineAttrs", new RegExp(`^${ATTR_BODY}`)),
	renderer: (token) => `<!--attr:${(token as AttrToken).index}-->`,
};

function applyAttributeMarkers(html: string): string {
	// Inline: attach to the element that closes right before the marker.
	html = html.replace(/<([a-z][a-z0-9]*)([^>]*)>((?:(?!<\1[\s>])[\s\S])*?)<\/\1><!--attr:(\d+)-->/g, (_, tag, attrs, inner, index) => {
		return `<${tag}${applyAttributes(attrs, pendingAttrs[Number(index)])}>${inner}</${tag}>`;
	});
	// Block: attach to the next opening tag.
	html = html.replace(/<!--attr:(\d+)-->\s*<([a-z][a-z0-9]*)([^>]*)>/g, (_, index, tag, attrs) => {
		return `<${tag}${applyAttributes(attrs, pendingAttrs[Number(index)])}>`;
	});
	// Markers with nothing to attach to are dropped, as Markdig does.
	return html.replace(/<!--attr:\d+-->/g, "");
}

// --- Auto identifiers -----------------------------------------------------------------------------

let usedIds = new Map<string, number>();

/** Markdig AutoIdentifiers: lowercase, keep letters/digits/-/_/., spaces become dashes, no leading non-letters. */
function headingId(text: string): string {
	let id = text
		.toLowerCase()
		.replace(/<[^>]+>/g, "")
		.replace(/[^\p{L}\p{N}\s_.-]/gu, "")
		.trim()
		.replace(/\s+/g, "-")
		.replace(/^[^\p{L}]+/u, "");
	if (!id) id = "section";
	const count = usedIds.get(id) ?? 0;
	usedIds.set(id, count + 1);
	return count === 0 ? id : `${id}-${count}`;
}

const marked = new Marked({ gfm: true, async: false });
marked.use({
	extensions: [blockAttrsExtension, inlineAttrsExtension, capsExtension],
	renderer: {
		heading({ tokens, depth, text }) {
			return `<h${depth} id="${escapeHtml(headingId(text))}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
		},
	},
	hooks: {
		preprocess(markdown) {
			pendingAttrs = [];
			usedIds = new Map();
			return markdown;
		},
		postprocess: applyAttributeMarkers,
	},
});

export function renderMarkdown(markdown: string): string {
	return marked.parse(markdown, { async: false });
}

/**
 * Port of kpfw Nl2Br. The legacy site ran on Windows, so only CRLF line endings became <br />.
 */
export function nl2br(text: string): string {
	return text.replace(/\r\n/g, "<br />");
}
