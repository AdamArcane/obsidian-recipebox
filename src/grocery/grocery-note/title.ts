/**
 * Builds the grocery list note's title line from the configured heading.
 */
import { RecipeBoxSettings } from "../../settings/settings-types";
import { DEFAULT_SETTINGS } from "../../settings/settings-defaults";

export function groceryTitleLine(settings: RecipeBoxSettings): string {
	// The setting holds the text only. A typed "#" would render literally, and
	// a cleared field would leave a bare "#", so both are normalised here.
	const text = settings.groceryListHeading.replace(/^[\s#]+/, "").trim();
	return `# ${text || DEFAULT_SETTINGS.groceryListHeading}`;
}
