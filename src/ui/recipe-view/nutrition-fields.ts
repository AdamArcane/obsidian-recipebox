/**
 * Defines the four standard nutrition fields (calories, protein, fat, carbs)
 * and resolves their display values with per-serving or total scaling.
 */
import { t as translateUi } from "../../i18n";
import { RecipeBoxSettings } from "../../settings/settings-types";
import { fmNutrient } from "./frontmatter-read-helpers";

export interface NutritionFieldDef {
	label: string;
	unit: string;
	settingsKey: keyof RecipeBoxSettings;
	aliases: string[];
}

export const NUTRITION_FIELDS: NutritionFieldDef[] = [
	{ label: translateUi("Calories"), unit: "", settingsKey: "caloriesProperty", aliases: ["calories", "kcal", "cal"] },
	{ label: translateUi("Protein"), unit: translateUi("g"), settingsKey: "proteinProperty", aliases: ["protein"] },
	{ label: translateUi("Fat"), unit: translateUi("g"), settingsKey: "fatProperty", aliases: ["fat", "total fat"] },
	{ label: translateUi("Carbs"), unit: translateUi("g"), settingsKey: "carbsProperty", aliases: ["carbs", "carbohydrates", "carbohydrate"] },
];

function formatNutritionNumber(n: number): string {
	if (Math.abs(n - Math.round(n)) < 0.05) return String(Math.round(n));
	return n.toFixed(1);
}

export function resolveNutritionDisplay(
	fm: Record<string, unknown>,
	field: NutritionFieldDef,
	settings: RecipeBoxSettings,
	servings: number | null,
	multiplier: number,
): string {
	const configuredKey = settings[field.settingsKey] as string;
	const lookupKeys = [configuredKey, ...field.aliases.filter(a => a !== configuredKey)];
	const raw = fmNutrient(fm, lookupKeys);
	if (raw === null) return "—";

	const source = settings.nutritionSource;
	const display = settings.nutritionDisplay;

	let value = raw;
	// The basis of the number being shown. Stays at the source basis when it
	// can't be converted for lack of a servings count.
	let basis: "per-serving" | "total" = source === "per-serving" ? "per-serving" : "total";

	if (servings && servings > 0) {
		if (source === "per-serving" && display === "total") {
			value *= servings;
			basis = "total";
		} else if (source === "recipe-total" && display === "per-serving") {
			value /= servings;
			basis = "per-serving";
		}
	}

	// Scaling a recipe makes more servings, not bigger ones, so only a total
	// follows the multiplier (servings here is the unscaled count).
	if (basis === "total") value *= multiplier;

	return formatNutritionNumber(value) + (field.unit ? " " + field.unit : "");
}
