/**
 * Generic runner for the locale duration-phrase fixtures: every language gets
 * the same checks. Adding a language is dropping a fixture file that exports
 * `locale`; the glob below picks it up without any runner change.
 */
import { describe, it, expect } from "vitest";
import { compileDurationPhrases, matchToSeconds } from "../../src/ui/timer/duration-detect";
import { parseDurationInput } from "../../src/ui/timer/parse-duration-input";
import { DurationPhraseLocale } from "./fixtures/duration-phrase-locale";

const modules = import.meta.glob<{ locale?: DurationPhraseLocale }>("./fixtures/duration-phrases.*.ts", { eager: true });

const locales: DurationPhraseLocale[] = Object.entries(modules).flatMap(([path, module]) => {
	if (!module.locale) throw new Error(`Duration-phrase fixture must export "locale": ${path}`);
	// Without cases the generated describes would exist but assert nothing, so
	// treat an incomplete fixture as an error rather than a green run.
	if (module.locale.matchCases.length === 0) throw new Error(`Duration-phrase fixture has no match cases: ${path}`);
	if (module.locale.inputCases.length === 0) throw new Error(`Duration-phrase fixture has no input cases: ${path}`);
	return [module.locale];
});

// A renamed fixture directory or broken glob must fail loudly instead of
// registering zero describes and reporting a passing suite.
if (locales.length === 0) throw new Error('No duration-phrase fixtures matched "./fixtures/duration-phrases.*.ts"');

function firstMatch(re: RegExp, text: string): RegExpExecArray | null {
	re.lastIndex = 0;
	return re.exec(text);
}

for (const locale of locales) {
	describe(`Duration phrases: ${locale.name}`, () => {
		it("parses the documented recipe phrases", () => {
			for (const testCase of locale.matchCases) {
				const phrases = testCase.phrases ?? locale.phrases;
				const lookup = compileDurationPhrases(phrases);
				const match = firstMatch(lookup.re, testCase.text);
				expect(match, testCase.text).not.toBeNull();
				if (testCase.matchText) expect(match![0], testCase.text).toBe(testCase.matchText);
				expect(matchToSeconds(match!, testCase.rangeDefault ?? "max", lookup), testCase.text).toBe(testCase.seconds);
			}
		});

		it("parses manual timer input", () => {
			for (const testCase of locale.inputCases) {
				expect(parseDurationInput(testCase.text, "max", testCase.phrases ?? locale.phrases), testCase.text).toBe(testCase.seconds);
			}
		});
	});
}
