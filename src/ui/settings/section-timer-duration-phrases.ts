/**
 * Settings row for user-defined timer duration phrases. Mappings are edited as
 * rows but stay stored in the same "aliases -> target" text format the parser
 * compiles, so the field remains copy-pasteable between vaults.
 */
import { t as translateUi } from "../../i18n";
import { Setting } from "obsidian";
import { parseDurationTarget } from "../timer/duration-detect";
import { RecipeBoxSettings } from "../../settings/settings-types";

interface DurationMapping {
	aliases: string;
	target: string;
}

function readMappings(value: string): DurationMapping[] {
	return value
		.split("\n")
		.map((line) => {
			// First arrow only, matching compileDurationPhrases.
			const arrow = line.indexOf("->");
			if (arrow === -1) return { aliases: line.trim(), target: "" };
			return { aliases: line.slice(0, arrow).trim(), target: line.slice(arrow + 2).trim() };
		})
		.filter((mapping) => mapping.aliases.length > 0);
}

function writeMappings(settings: RecipeBoxSettings, mappings: DurationMapping[]): void {
	settings.timerDurationPhrases = mappings
		.filter((mapping) => mapping.aliases.trim())
		.map((mapping) => `${mapping.aliases.trim()} -> ${mapping.target.trim()}`)
		.join("\n");
}

export function renderDurationPhrasesRow(
	setting: Setting,
	settings: RecipeBoxSettings,
	save: () => Promise<void>,
): void {
	// Reuses the unit-mapping layout: an inline row editor cannot be expressed
	// with the declarative control types, and both rows share the same shape.
	setting.settingEl.addClass("rb-unit-mapping-setting");

	const mappings = readMappings(settings.timerDurationPhrases);
	const list = setting.controlEl.createDiv("rb-unit-mapping-list");

	const render = (): void => {
		list.empty();
		mappings.forEach((mapping, index) => {
			const row = list.createDiv("rb-list-row");
			const aliases = row.createEl("input", {
				type: "text",
				value: mapping.aliases,
				placeholder: translateUi("Aliases, separated by commas"),
			});
			const target = row.createEl("input", {
				type: "text",
				value: mapping.target,
				placeholder: translateUi("Target, e.g. min, hour, 15 min, range"),
			});
			const remove = row.createEl("button", { text: translateUi("Remove") });
			const hint = row.createDiv({
				cls: "rb-unit-mapping-hint setting-item-description",
				text: translateUi("This phrase has no valid target and is ignored. Use min, hour, sec, a value like 15 min, or range."),
			});
			hint.toggle(parseDurationTarget(mapping.target) === null);

			aliases.addEventListener("change", () => {
				mapping.aliases = aliases.value;
				writeMappings(settings, mappings);
				void save();
			});
			target.addEventListener("change", () => {
				mapping.target = target.value;
				writeMappings(settings, mappings);
				void save().then(() => render());
			});
			remove.addEventListener("click", () => {
				mappings.splice(index, 1);
				writeMappings(settings, mappings);
				void save().then(() => render());
			});
		});

		const add = list.createEl("button", { text: translateUi("Add duration phrase") });
		add.addEventListener("click", () => {
			mappings.push({ aliases: "", target: "" });
			void save().then(() => render());
		});
	};

	render();
}
