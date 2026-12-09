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

const NL_PHRASES = [
	"minuut, minuten, min. -> min",
	"seconde, seconden -> sec",
	"uur, uren -> hour",
	"kwartier, kwartieren, kwartiertje, kwartiertjes, een kwartier, een kwartiertje -> 15 min",
	"half uur, een half uur, half uurtje, een half uurtje -> 30 min",
	"anderhalf uur -> 90 min",
	"tot -> range",
].join("\n");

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

	it("rounds after multiplying: 1.5 hours is 90 minutes, not 2 hours", () => {
		expect(secondsFor("Kook 1.5 hours")).toBe(5400);
	});
});

describe("decimal comma", () => {
	it("parses a comma decimal with a unit alias", () => {
		const lookup = compileDurationPhrases("uur -> hour");
		const match = firstMatch(lookup.re, "Kook 1,5 uur")!;
		expect(match[0]).toBe("1,5 uur");
		expect(matchToSeconds(match, "max", lookup)).toBe(5400);
	});

	it("parses a half hour written with a comma", () => {
		expect(secondsFor("Wacht 0,5 uur", "uur -> hour")).toBe(1800);
	});
});

describe("configured unit aliases", () => {
	it("matches localized minutes in the plain branch", () => {
		expect(secondsFor("Bak 10 minuten", "minuten -> min")).toBe(600);
	});

	it("matches localized hours in the compound branch", () => {
		expect(secondsFor("Sudder 1 uur 30 minuten", "uur -> hour\nminuten -> min")).toBe(5400);
	});

	it("consumes the period of an alias like 'min.'", () => {
		const lookup = compileDurationPhrases("min. -> min");
		const match = firstMatch(lookup.re, "Laat 10 min. rusten")!;
		expect(match[0]).toBe("10 min.");
		expect(matchToSeconds(match, "max", lookup)).toBe(600);
	});

	it("keeps unit aliases ahead of fixed phrases (base branches win)", () => {
		expect(secondsFor("Wacht 10 uur", "uur -> hour\nhalf uur -> 30 min")).toBe(36000);
		expect(secondsFor("Wacht half uur", "uur -> hour\nhalf uur -> 30 min")).toBe(1800);
	});
});

describe("configured range words", () => {
	it("matches a localized range word and consumes the whole range", () => {
		const phrases = "minuten -> min\ntot -> range";
		const lookup = compileDurationPhrases(phrases);
		const match = firstMatch(lookup.re, "Sudder 10 tot 15 minuten")!;
		expect(match[0]).toBe("10 tot 15 minuten");
		expect(matchToSeconds(match, "max", lookup)).toBe(900);
		expect(matchToSeconds(match, "min", lookup)).toBe(600);
	});

	it("supports a range word containing a slash", () => {
		expect(secondsFor("Kook 10 t/m 15 minuten", "minuten -> min\nt/m -> range")).toBe(900);
	});
});

describe("configured fixed phrases", () => {
	it("parses a fixed phrase with an implicit multiplier of one", () => {
		expect(secondsFor("Laat een kwartier sudderen", "een kwartier -> 15 min")).toBe(900);
	});

	it("multiplies a fixed phrase with a leading number", () => {
		const phrases = "kwartier, kwartieren -> 15 min";
		expect(secondsFor("Kook 1 kwartier", phrases)).toBe(900);
		expect(secondsFor("Kook 2 kwartier", phrases)).toBe(1800);
		expect(secondsFor("Kook 2 kwartieren", phrases)).toBe(1800);
	});

	it("does not treat a digit-leading alias as a count multiplier", () => {
		expect(secondsFor("Wacht 15 minuten", "15 minuten -> 15 min")).toBe(900);
		expect(secondsFor("Wacht 1.5 uur", "1.5 uur -> 90 min")).toBe(5400);
	});

	it("treats a comma between digits as a decimal inside an alias", () => {
		const phrases = "1,5 uur -> 90 min";
		expect(secondsFor("Wacht 1,5 uur", phrases)).toBe(5400);
		// The alias must not degrade into the fragments "1" and "5 uur".
		expect(secondsFor("Voeg 1 theelepel zout toe", phrases)).toBeNull();
	});

	it("parses a multi-word fixed phrase", () => {
		expect(secondsFor("Zet een half uur in de oven", "een half uur -> 30 min")).toBe(1800);
	});

	it("parses a single-word-looking fixed phrase", () => {
		expect(secondsFor("Laat anderhalf uur stoven", "anderhalf uur -> 90 min")).toBe(5400);
	});

	it("prefers the longest fixed alias over a shorter one", () => {
		// Reversed order on purpose: compilation sorts by alias length, so the
		// shorter "uur" mapping cannot claim "half uur" and return an hour.
		const phrases = "half uur -> 30 min\nuur -> 60 min";
		const lookup = compileDurationPhrases(phrases);
		const match = firstMatch(lookup.re, "Wacht half uur")!;
		expect(match[0]).toBe("half uur");
		expect(matchToSeconds(match, "max", lookup)).toBe(1800);
	});

	it("lets a later mapping replace an earlier one for the same alias", () => {
		expect(secondsFor("Kook een kwartier", "kwartier -> 15 min\nkwartier -> 10 min")).toBe(600);
	});

	it("lets a later mapping move an alias between categories", () => {
		expect(secondsFor("Kook kwartier", "kwartier -> min\nkwartier -> 15 min")).toBe(900);
		expect(secondsFor("Kook 10 kwartier", "kwartier -> 15 min\nkwartier -> min")).toBe(600);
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
		expect(secondsFor("Wacht 10 café", "cafe\u0301 -> min")).toBe(600);
	});

	it("uses NFC and lowercase when reading targets", () => {
		expect(secondsFor("Wacht 2 KWARTIER", "KWARTIER -> 15 MIN")).toBe(1800);
	});

	it("memoizes on the settings string", () => {
		const first = getDurationPhrases("uur -> hour");
		expect(getDurationPhrases("uur -> hour")).toBe(first);
		expect(getDurationPhrases("")).not.toBe(first);
	});
});

describe("Nederlandse voorbeeldset", () => {
	it("parses the documented Dutch recipes", () => {
		expect(secondsFor("Bak 10 minuten.", NL_PHRASES)).toBe(600);
		expect(secondsFor("Sudder 10 tot 15 minuten.", NL_PHRASES)).toBe(900);
		expect(secondsFor("Wacht 1,5 uur.", NL_PHRASES)).toBe(5400);
		expect(secondsFor("Laat een kwartier sudderen.", NL_PHRASES)).toBe(900);
		expect(secondsFor("Zet een half uur in de oven.", NL_PHRASES)).toBe(1800);
		expect(secondsFor("Laat anderhalf uur stoven.", NL_PHRASES)).toBe(5400);
		expect(secondsFor("Rust 10 min.", NL_PHRASES)).toBe(600);
	});

	it("applies the multiplier to every alias in a fixed-phrase group", () => {
		// The full set has longer aliases than "kwartier" and "half uur", which
		// used to prevent the optional number from binding to those shorter forms.
		expect(secondsFor("Kook 2 kwartier.", NL_PHRASES)).toBe(1800);
		expect(secondsFor("Wacht 2 half uur.", NL_PHRASES)).toBe(3600);
	});
});

describe("parseDurationInput", () => {
	it("accepts configured phrases", () => {
		expect(parseDurationInput("1,5 uur", "max", NL_PHRASES)).toBe(5400);
	});

	it("keeps the existing English behaviour without phrases", () => {
		expect(parseDurationInput("10 min", "max")).toBe(600);
	});

	it("keeps the strict bare-number path ahead of duration phrases", () => {
		// parseTimeInput runs first, so a bare decimal is minutes, not an hour.
		expect(parseDurationInput("1.5", "max", NL_PHRASES)).toBe(90);
	});
});
