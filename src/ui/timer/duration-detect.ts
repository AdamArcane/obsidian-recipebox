/**
 * Regex patterns and parser for detecting cooking durations in instruction text,
 * supporting ranges, compound h/m expressions, and plain minutes or seconds.
 *
 * Range patterns are declared before single-value patterns to prevent partial
 * consumption of "10–15 minutes" by a plain-minutes branch.
 */
// Range patterns must appear before single-value patterns so "10-15 minutes"
// or "10 to 15 minutes" isn't partially consumed by the plain-minutes branch first.
// Groups: (1,2) hour range · (3,4) min range · (5,6) sec range
//         (7,8) hours+opt-minutes · (9) plain minutes · (10) plain seconds
const NUM = String.raw`\d+(?:[.,]\d+)?`;
const SEP = String.raw`\s*(?:[-–]|\bto\b)\s*`;
export const DURATION_RE = new RegExp(
	String.raw`\b(${NUM})${SEP}(${NUM})\s*hours?\b` +
	String.raw`|\b(${NUM})${SEP}(${NUM})\s*min(?:utes?)?\b` +
	String.raw`|\b(${NUM})${SEP}(${NUM})\s*sec(?:onds?)?\b` +
	String.raw`|\b(${NUM})\s*hours?\b(?:\s*(${NUM})\s*min(?:utes?)?\b)?` +
	String.raw`|\b(${NUM})\s*min(?:utes?)?\b` +
	String.raw`|\b(${NUM})\s*sec(?:onds?)?\b`,
	"gi",
);

// Rounding happens after multiplying: rounding first turned "1.5 hours" into
// 2 hours (7200s) instead of the intended 5400s.
function seconds(value: string, factor: number): number {
	return Math.round(parseFloat(value.replace(",", ".")) * factor);
}

function pickBound(loSec: number, hiSec: number, pref: "min" | "max"): number {
	return pref === "max" ? Math.max(loSec, hiSec) : Math.min(loSec, hiSec);
}

export function matchToSeconds(m: RegExpExecArray, rangeDefault: "min" | "max"): number {
	if (m[1]) return pickBound(seconds(m[1], 3600), seconds(m[2], 3600), rangeDefault);
	if (m[3]) return pickBound(seconds(m[3], 60),   seconds(m[4], 60),   rangeDefault);
	if (m[5]) return pickBound(seconds(m[5], 1),    seconds(m[6], 1),    rangeDefault);
	if (m[7]) return seconds(m[7], 3600) + (m[8] ? seconds(m[8], 60) : 0);
	if (m[9]) return seconds(m[9], 60);
	if (m[10]) return seconds(m[10], 1);
	return 0;
}
