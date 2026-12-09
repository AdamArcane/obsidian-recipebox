/**
 * Shared shape for locale duration-phrase fixtures: the mapping block a user of
 * that language would paste into settings, plus the timer output each recipe
 * phrase should produce. Fixtures are data only; the generic runner in
 * duration-phrases-locales.test.ts turns them into tests.
 */

export interface DurationPhraseMatchCase {
	/** Recipe text containing the phrase. */
	text: string;
	seconds: number;
	/** Asserts the full matched span when the exact text matters. */
	matchText?: string;
	rangeDefault?: "min" | "max";
	/** Overrides the locale mapping block for this case. */
	phrases?: string;
}

export interface DurationPhraseInputCase {
	/** Manual timer modal input. */
	text: string;
	seconds: number;
	phrases?: string;
}

export interface DurationPhraseLocale {
	name: string;
	phrases: string;
	matchCases: DurationPhraseMatchCase[];
	inputCases: DurationPhraseInputCase[];
}
