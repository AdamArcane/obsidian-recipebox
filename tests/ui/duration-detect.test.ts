import { describe, it, expect } from "vitest";
import { compileDurationPhrases, matchToSeconds, getDurationPhrases } from "../../src/ui/timer/duration-detect";
import { parseDurationInput } from "../../src/ui/timer/parse-duration-input";

function firstMatch(re: RegExp, text: string): RegExpExecArray | null {
	re.lastIndex = 0;
	return re.exec(text);
}

function secondsFor(text: string, phrases = "", rangeDefault: "min" | "max" = "max"): number | null {
	const lookup = compileDurationPhrases(phrases);
	const match = firstMatch(lookup.re, text);
	return match ? matchToSeconds(match, rangeDefault, lookup) : null;
}

describe("English base pattern", () => {
	it("parses plain minutes", () => {
		expect(secondsFor("Bake for 10 minutes")).toBe(600);
	});

	it("parses plain seconds", () => {
		expect(secondsFor("Microwave for 30 seconds")).toBe(30);
	});

	it("parses hours with optional minutes", () => {
		expect(secondsFor("Roast for 1 hour 30 minutes")).toBe(5400);
	});

	it("parses a bare hour with no minutes", () => {
		expect(secondsFor("Simmer for 2 hours")).toBe(7200);
	});

	it("resolves a minute range using the 'max' preference", () => {
		expect(secondsFor("Cook 10-15 minutes", "", "max")).toBe(900);
	});

	it("resolves a minute range using the 'min' preference", () => {
		expect(secondsFor("Cook 10-15 minutes", "", "min")).toBe(600);
	});

	it("resolves an hour range", () => {
		expect(secondsFor("Slow cook 2-3 hours")).toBe(10800);
	});

	it("resolves a 'to'-worded range the same as a hyphen range", () => {
		expect(secondsFor("Cook 10 to 15 minutes")).toBe(900);
	});

	it("does not match text with no duration", () => {
		expect(secondsFor("Season with salt and pepper")).toBeNull();
	});

	it("parses a decimal comma", () => {
		expect(secondsFor("Cook 1,5 hours")).toBe(5400);
	});

	it("parses a half hour written with a comma", () => {
		expect(secondsFor("Wait 0,5 hours")).toBe(1800);
	});

	it("rounds after multiplying: 1.5 hours is 90 minutes, not 2 hours", () => {
		expect(secondsFor("Cook 1.5 hours")).toBe(5400);
	});
});

describe("configured unit aliases", () => {
	it("matches a configured abbreviation in the plain branch", () => {
		expect(secondsFor("Bake for 10 mins", "mins -> min")).toBe(600);
	});

	it("matches localized units in the compound branch", () => {
		expect(secondsFor("Roast 1 hr 30 mins", "hr -> hour\nmins -> min")).toBe(5400);
	});

	it("consumes the period of an alias like 'min.'", () => {
		const lookup = compileDurationPhrases("min. -> min");
		const match = firstMatch(lookup.re, "Wait 10 min. Then serve")!;
		expect(match[0]).toBe("10 min.");
		expect(matchToSeconds(match, "max", lookup)).toBe(600);
	});

	it("keeps unit aliases ahead of fixed phrases (base branches win)", () => {
		expect(secondsFor("Wait 10 mins", "mins -> min\nhalf min -> 30 sec")).toBe(600);
		expect(secondsFor("Wait half min", "mins -> min\nhalf min -> 30 sec")).toBe(30);
	});
});

describe("configured range words", () => {
	it("matches a localized range word and consumes the whole range", () => {
		const phrases = "mins -> min\nor -> range";
		const lookup = compileDurationPhrases(phrases);
		const match = firstMatch(lookup.re, "Cook 10 or 15 mins")!;
		expect(match[0]).toBe("10 or 15 mins");
		expect(matchToSeconds(match, "max", lookup)).toBe(900);
		expect(matchToSeconds(match, "min", lookup)).toBe(600);
	});
});

describe("configured fixed phrases", () => {
	it("parses a fixed phrase with an implicit multiplier of one", () => {
		expect(secondsFor("Rest for a quarter hour", "quarter hour -> 15 min")).toBe(900);
	});

	it("multiplies a fixed phrase with a leading number", () => {
		const phrases = "quarter hour, quarter hours -> 15 min";
		expect(secondsFor("Cook 1 quarter hour", phrases)).toBe(900);
		expect(secondsFor("Cook 2 quarter hour", phrases)).toBe(1800);
		expect(secondsFor("Cook 2 quarter hours", phrases)).toBe(1800);
	});

	it("does not treat a digit-leading alias as a count multiplier", () => {
		expect(secondsFor("Wait 15 minutes", "15 minutes -> 15 min")).toBe(900);
		expect(secondsFor("Wait 1.5 hours", "1.5 hours -> 90 min")).toBe(5400);
	});

	it("treats a comma between digits as a decimal inside an alias", () => {
		const phrases = "1,5 hours -> 90 min";
		expect(secondsFor("Wait 1,5 hours", phrases)).toBe(5400);
		// The alias must not degrade into the fragments "1" and "5 hours".
		expect(secondsFor("Add 1 teaspoon of salt", phrases)).toBeNull();
	});

	it("parses a multi-word fixed phrase", () => {
		expect(secondsFor("Bake for a half hour", "half hour -> 30 min")).toBe(1800);
	});

	it("parses a single-word-looking fixed phrase", () => {
		expect(secondsFor("Simmer an hour and a half", "hour and a half -> 90 min")).toBe(5400);
	});

	it("prefers the longest fixed alias over a shorter one", () => {
		// Reversed order on purpose: compilation sorts by alias length, so the
		// shorter "hour" mapping cannot claim "half hour" and return an hour.
		const phrases = "half hour -> 30 min\nhour -> 60 min";
		const lookup = compileDurationPhrases(phrases);
		const match = firstMatch(lookup.re, "Wait half hour")!;
		expect(match[0]).toBe("half hour");
		expect(matchToSeconds(match, "max", lookup)).toBe(1800);
	});

	it("lets a later mapping replace an earlier one for the same alias", () => {
		expect(secondsFor("Wait a quarter", "quarter -> 15 min\nquarter -> 10 min")).toBe(600);
	});

	it("lets a later mapping move an alias between categories", () => {
		expect(secondsFor("Cook quarter", "quarter -> min\nquarter -> 15 min")).toBe(900);
		expect(secondsFor("Cook 10 quarter", "quarter -> 15 min\nquarter -> min")).toBe(600);
	});
});

describe("compiler robustness", () => {
	it("silently ignores an invalid target", () => {
		const lookup = compileDurationPhrases("foo -> bar");
		expect(firstMatch(lookup.re, "foo")).toBeNull();
		expect(secondsFor("Bake 10 minutes", "foo -> bar")).toBe(600);
	});

	it("normalizes aliases to NFC so decomposed settings still match precomposed text", () => {
		// Decomposed "café" in settings; recipe text is precomposed.
		expect(secondsFor("Wait 10 café", "cafe\u0301 -> min")).toBe(600);
	});

	it("uses NFC and lowercase when reading targets", () => {
		expect(secondsFor("Wait 2 QUARTER", "QUARTER -> 15 MIN")).toBe(1800);
	});

	it("memoizes on the settings string", () => {
		const first = getDurationPhrases("hour -> hour");
		expect(getDurationPhrases("hour -> hour")).toBe(first);
		expect(getDurationPhrases("")).not.toBe(first);
	});
});

describe("parseDurationInput", () => {
	it("keeps the existing English behaviour without phrases", () => {
		expect(parseDurationInput("10 min", "max")).toBe(600);
	});

	it("keeps the strict bare-number path ahead of duration phrases", () => {
		// parseTimeInput runs first, so a bare decimal is minutes, not an hour.
		expect(parseDurationInput("1.5", "max", "quarter -> 15 min")).toBe(90);
	});
});
