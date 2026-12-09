/**
 * Dutch duration phrases: the settings mapping block a Dutch user would paste,
 * plus recipe and manual-input cases covering comma decimals, ranges, and fixed
 * phrases such as "anderhalf uur".
 */
import type { DurationPhraseLocale } from "./duration-phrase-locale";

// Every fixture file exports its set as "locale" so the runner can discover
// it by filename; no runner change is needed to add a language.
export const locale: DurationPhraseLocale = {
	name: "Dutch",
	phrases: [
		"minuut, minuten, min. -> min",
		"seconde, seconden -> sec",
		"uur, uren -> hour",
		"kwartier, kwartieren, kwartiertje, kwartiertjes, een kwartier, een kwartiertje -> 15 min",
		"half uur, een half uur, half uurtje, een half uurtje -> 30 min",
		"anderhalf uur -> 90 min",
		"tot -> range",
	].join("\n"),
	matchCases: [
		{ text: "Bak 10 minuten.", seconds: 600 },
		{ text: "Sudder 10 tot 15 minuten.", seconds: 900, matchText: "10 tot 15 minuten" },
		{ text: "Sudder 10 tot 15 minuten.", seconds: 600, rangeDefault: "min" },
		{ text: "Sudder 1 uur 30 minuten.", seconds: 5400 },
		{ text: "Wacht 1,5 uur.", seconds: 5400 },
		{ text: "Wacht 0,5 uur.", seconds: 1800 },
		{ text: "Wacht 10 uur.", seconds: 36000 },
		{ text: "Wacht half uur.", seconds: 1800 },
		{ text: "Wacht 2 half uur.", seconds: 3600 },
		{ text: "Laat een kwartier sudderen.", seconds: 900 },
		{ text: "Laat een kwartiertje sudderen.", seconds: 900 },
		{ text: "Kook 1 kwartier.", seconds: 900 },
		{ text: "Kook 2 kwartier.", seconds: 1800 },
		{ text: "Kook 2 kwartieren.", seconds: 1800 },
		{ text: "Zet een half uur in de oven.", seconds: 1800 },
		{ text: "Laat anderhalf uur stoven.", seconds: 5400 },
		{ text: "Rust 10 min.", seconds: 600, matchText: "10 min." },
		{ text: "Kook 10 t/m 15 minuten.", seconds: 900, phrases: "minuten -> min\nt/m -> range" },
	],
	inputCases: [
		{ text: "1,5 uur", seconds: 5400 },
		{ text: "10 tot 15 minuten", seconds: 900 },
	],
};
