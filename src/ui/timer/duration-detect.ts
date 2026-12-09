/**
 * Compiles and parses cooking durations in instruction text. The English
 * pattern is the base; user settings can add unit aliases, fixed phrases and
 * range words without putting any language-specific words in core code.
 *
 * Range patterns are declared before single-value patterns to prevent partial
 * consumption of "10–15 minutes" by a plain-minutes branch.
 */

type DurationUnit = "hour" | "min" | "sec";

export type DurationTarget =
	| { kind: "unit"; unit: DurationUnit }
	| { kind: "fixed"; seconds: number }
	| { kind: "range" };

export interface DurationLookup {
	re: RegExp;
	/** Named capture group -> target seconds, for fixed phrases such as "quarto de hora". */
	fixed: Record<string, number>;
}

// Decimal commas are accepted because the ingredient parser already treats
// them as decimal dividers; a Portuguese recipe says "1,5 hora", not "1.5 hora".
const NUM = String.raw`\d+(?:[.,]\d+)?`;

const HOUR_FACTOR = 3600;
const MIN_FACTOR = 60;
const SEC_FACTOR = 1;

// The unit words for mapping targets have a single source of truth: the target
// regex and the lookup below are built from the same lists, so they cannot
// drift apart and make one of them silently wrong.
const HOUR_WORDS = ["hour", "hours", "h"];
const MIN_WORDS = ["min", "mins", "minute", "minutes", "m"];
const SEC_WORDS = ["sec", "secs", "second", "seconds", "s"];

const UNIT_BY_WORD: Record<string, DurationUnit> = {};
for (const word of HOUR_WORDS) UNIT_BY_WORD[word] = "hour";
for (const word of MIN_WORDS) UNIT_BY_WORD[word] = "min";
for (const word of SEC_WORDS) UNIT_BY_WORD[word] = "sec";

const TARGET_RE = new RegExp(`^(?:(\\d+(?:[.,]\\d+)?)\\s*)?(${[...HOUR_WORDS, ...MIN_WORDS, ...SEC_WORDS].join("|")})$`);

function unitFactor(unit: DurationUnit): number {
	if (unit === "hour") return HOUR_FACTOR;
	if (unit === "min") return MIN_FACTOR;
	return SEC_FACTOR;
}

/**
 * Parses one mapping target. Bare units become unit aliases, a number plus
 * unit becomes a fixed phrase, and "range" adds a word to the range separator.
 */
export function parseDurationTarget(raw: string): DurationTarget | null {
	const target = raw.trim().normalize("NFC").toLowerCase();
	if (!target) return null;
	if (target === "range") return { kind: "range" };

	const match = TARGET_RE.exec(target);
	if (!match) return null;
	const unit = UNIT_BY_WORD[match[2]];
	if (match[1]) {
		const value = parseFloat(match[1].replace(",", "."));
		return { kind: "fixed", seconds: Math.round(value * unitFactor(unit)) };
	}
	return { kind: "unit", unit };
}

// A trailing period is part of aliases such as "min.", and \b after a
// non-word character never matches, so only word endings get a boundary.
// Leading boundaries stop a unit alias from matching inside a longer word.
function aliasPattern(alias: string): string {
	const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const start = /^\w/.test(alias) ? "\\b" : "";
	const end = /\w$/.test(alias) ? "\\b" : "";
	return `${start}${escaped}${end}`;
}

interface AliasAlternative {
	pattern: string;
	length: number;
}

// Longest first so "min." wins over the built-in "min" and a fixed phrase
// like "meia hora" is not pre-empted by a shorter "hora" alias.
function alternativesPattern(alternatives: AliasAlternative[]): string {
	const sorted = [...alternatives].sort((a, b) => b.length - a.length);
	return `(?:${sorted.map((alternative) => alternative.pattern).join("|")})`;
}

function unitFragment(base: string, baseLength: number, aliases: string[]): string {
	return alternativesPattern([
		{ pattern: base, length: baseLength },
		...aliases.map((alias) => ({ pattern: aliasPattern(alias), length: alias.length })),
	]);
}

function separatorFragment(rangeAliases: string[]): string {
	const extras = [...rangeAliases]
		.sort((a, b) => b.length - a.length)
		.map(aliasPattern);
	return String.raw`\s*(?:[-–]|\bto\b${extras.length ? `|${extras.join("|")}` : ""})\s*`;
}

interface FixedPhraseGroup {
	seconds: number;
	aliases: string[];
}

// A comma between digits is a decimal divider (matching NUM), not an alias
// separator: "1,5 uur" is one alias, not the fragments "1" and "5 uur".
function splitAliases(aliasesText: string): string[] {
	const merged: string[] = [];
	for (const part of aliasesText.normalize("NFC").split(",").map((value) => value.trim().toLowerCase())) {
		const previous = merged[merged.length - 1];
		if (previous !== undefined && /\d$/.test(previous) && /^\d/.test(part)) merged[merged.length - 1] = `${previous},${part}`;
		else if (part) merged.push(part);
	}
	return merged;
}

export function compileDurationPhrases(phrases = ""): DurationLookup {
	const unitAliases: Record<DurationUnit, string[]> = { hour: [], min: [], sec: [] };
	const unitByAlias = new Map<string, DurationUnit>();
	const rangeAliases = new Set<string>();
	const fixedByAlias = new Map<string, number>();

	for (const line of phrases.split("\n")) {
		// First arrow only, matching compileUnitSynonyms, so a target may itself
		// contain an arrow without being truncated.
		const arrow = line.indexOf("->");
		if (arrow === -1) continue;
		const aliasesText = line.slice(0, arrow).trim();
		if (!aliasesText) continue;
		const target = parseDurationTarget(line.slice(arrow + 2));
		// Invalid targets are skipped silently; the settings row shows a hint so
		// the user sees the line is ignored without losing the rest of the block.
		if (!target) continue;

		for (const alias of splitAliases(aliasesText)) {
			// Later definitions win, including when a word changes category.
			unitByAlias.delete(alias);
			rangeAliases.delete(alias);
			fixedByAlias.delete(alias);
			if (target.kind === "unit") unitByAlias.set(alias, target.unit);
			else if (target.kind === "range") rangeAliases.add(alias);
			else fixedByAlias.set(alias, target.seconds);
		}
	}

	for (const [alias, unit] of unitByAlias) unitAliases[unit].push(alias);

	const SEP = separatorFragment([...rangeAliases]);
	const HOUR = unitFragment(String.raw`hours?\b`, 4, unitAliases.hour);
	const MIN = unitFragment(String.raw`min(?:utes?)?\b`, 3, unitAliases.min);
	const SEC = unitFragment(String.raw`sec(?:onds?)?\b`, 3, unitAliases.sec);

	// Groups 1-10 belong to the base branches. Fixed phrases are appended with
	// named groups so their numbering can never shift those index checks.
	const sources = [
		String.raw`\b(${NUM})${SEP}(${NUM})\s*${HOUR}`,
		String.raw`\b(${NUM})${SEP}(${NUM})\s*${MIN}`,
		String.raw`\b(${NUM})${SEP}(${NUM})\s*${SEC}`,
		String.raw`\b(${NUM})\s*${HOUR}(?:\s*(${NUM})\s*${MIN})?`,
		String.raw`\b(${NUM})\s*${MIN}`,
		String.raw`\b(${NUM})\s*${SEC}`,
	];

	const fixedGroupsBySeconds = new Map<number, string[]>();
	for (const [alias, seconds] of fixedByAlias) {
		const aliases = fixedGroupsBySeconds.get(seconds) ?? [];
		aliases.push(alias);
		fixedGroupsBySeconds.set(seconds, aliases);
	}

	const fixed: Record<string, number> = {};
	const fixedGroups: FixedPhraseGroup[] = [...fixedGroupsBySeconds]
		.map(([seconds, aliases]) => ({ seconds, aliases }))
		.sort((a, b) => Math.max(...b.aliases.map((alias) => alias.length)) - Math.max(...a.aliases.map((alias) => alias.length)));
	for (const [index, group] of fixedGroups.entries()) {
		const name = `p${index}`;
		const aliases = [...group.aliases]
			.sort((a, b) => b.length - a.length)
			.map(aliasPattern)
			.join("|");
		// The count prefix is its own named group so an alias that itself starts
		// with digits ("15 minuten") is not mistaken for a multiplier, and the
		// \b guard stops the scan from re-entering a number mid-token.
		sources.push(`(?:\\b(?<${name}n>${NUM})\\s+)?(?<${name}>(?:${aliases}))`);
		fixed[name] = group.seconds;
	}

	return { re: new RegExp(sources.join("|"), "gi"), fixed };
}

// The compiled regex only changes when the settings string changes, while every
// recipe render asks for a lookup. One cache slot mirrors getUnitLookup.
let cachedKey: string | null = null;
let cachedLookup: DurationLookup | null = null;

export function getDurationPhrases(phrases = ""): DurationLookup {
	if (cachedLookup && cachedKey === phrases) return cachedLookup;
	cachedLookup = compileDurationPhrases(phrases);
	cachedKey = phrases;
	return cachedLookup;
}

// Rounding happens after multiplying: rounding first turned "1.5 hours" into
// 2 hours (7200s) instead of the intended 5400s.
function seconds(value: string, factor: number): number {
	return Math.round(parseFloat(value.replace(",", ".")) * factor);
}

function pickBound(loSec: number, hiSec: number, pref: "min" | "max"): number {
	return pref === "max" ? Math.max(loSec, hiSec) : Math.min(loSec, hiSec);
}

export function matchToSeconds(m: RegExpExecArray, rangeDefault: "min" | "max", lookup: DurationLookup): number {
	if (m.groups) {
		for (const [name, targetSeconds] of Object.entries(lookup.fixed)) {
			const matched = m.groups[name];
			if (!matched) continue;
			// "2 kwartieren" scales the target; a phrase without a count prefix
			// counts once ("een kwartier"). The prefix can still match
			// grammatical nonsense ("10 een kwartier"), which is harmless here.
			const count = m.groups[`${name}n`];
			const multiplier = count ? parseFloat(count.replace(",", ".")) : 1;
			return Math.round(multiplier * targetSeconds);
		}
	}

	if (m[1]) return pickBound(seconds(m[1], HOUR_FACTOR), seconds(m[2], HOUR_FACTOR), rangeDefault);
	if (m[3]) return pickBound(seconds(m[3], MIN_FACTOR), seconds(m[4], MIN_FACTOR), rangeDefault);
	if (m[5]) return pickBound(seconds(m[5], SEC_FACTOR), seconds(m[6], SEC_FACTOR), rangeDefault);
	if (m[7]) return seconds(m[7], HOUR_FACTOR) + (m[8] ? seconds(m[8], MIN_FACTOR) : 0);
	if (m[9]) return seconds(m[9], MIN_FACTOR);
	if (m[10]) return seconds(m[10], SEC_FACTOR);
	return 0;
}
