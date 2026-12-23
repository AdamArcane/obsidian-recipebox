## [0.5.1](https://github.com/AdamArcane/obsidian-recipebox/compare/0.5.0...0.5.1) (2026-12-23)

### Bug Fixes

* patch css-what and parse5 advisories ([e0fe148](https://github.com/AdamArcane/obsidian-recipebox/commit/e0fe148636623689074e0d17d4dd665cd6d615af))

## [0.5.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.4.1...0.5.0) (2026-12-23)

### Features

* add "does not equal" property filter ([a742974](https://github.com/AdamArcane/obsidian-recipebox/commit/a742974f50943b751e79db0376a3fdd1c8a852ed)), closes [#41](https://github.com/AdamArcane/obsidian-recipebox/issues/41)
* add configurable timer duration phrases ([d01e5bd](https://github.com/AdamArcane/obsidian-recipebox/commit/d01e5bdb6afcdd8c660dc53c254e30c343b45e73))
* configurable grocery list heading ([970c2de](https://github.com/AdamArcane/obsidian-recipebox/commit/970c2de73a064794ac0b26fb09de8b9819cb711c)), closes [#46](https://github.com/AdamArcane/obsidian-recipebox/issues/46)

### Bug Fixes

* add the missing Style Settings block ([193cce9](https://github.com/AdamArcane/obsidian-recipebox/commit/193cce9a188a829b9dd639196c66199e3483cb6c)), closes [#42](https://github.com/AdamArcane/obsidian-recipebox/issues/42)
* don't scale per-serving nutrition with the Scale stepper ([f632542](https://github.com/AdamArcane/obsidian-recipebox/commit/f632542084638824fd9eb3c6e9974ef8ae33ef22)), closes [#47](https://github.com/AdamArcane/obsidian-recipebox/issues/47)
* handle decimal commas and round timer durations correctly ([3b81c1c](https://github.com/AdamArcane/obsidian-recipebox/commit/3b81c1cb0beec12ae441d16906f61519cb020de3))
* harden duration phrase compilation ([472aca9](https://github.com/AdamArcane/obsidian-recipebox/commit/472aca9fb52d2c6ba4c2cd60a1958689b149ef3a))

## [0.4.1](https://github.com/AdamArcane/obsidian-recipebox/compare/0.4.0...0.4.1) (2026-11-17)

### Bug Fixes

* reword Pantry messages to follow Obsidian's sentence-case rule without lint suppressions ([3080911](https://github.com/AdamArcane/obsidian-recipebox/commit/3080911))
* update zod and undici to clear dependency security advisories ([3080911](https://github.com/AdamArcane/obsidian-recipebox/commit/3080911))

## [0.4.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.3.0...0.4.0) (2026-11-17)

### Features

* add opt-in two-way sync between the grocery list and a Nextcloud Pantry checklist, with its settings under a new Integrations group ([87ba8c2](https://github.com/AdamArcane/obsidian-recipebox/commit/87ba8c2b74d915808dd0d396b51590e88958dced)) ([8a85a08](https://github.com/AdamArcane/obsidian-recipebox/commit/8a85a089b444a434f43165ef9134ab19d6ee3076))
* sync Pantry quantity and name edits in both directions, keeping quantity and name in separate Pantry fields ([d2179ed](https://github.com/AdamArcane/obsidian-recipebox/commit/d2179ed1c6624f6c9b2455b31c0d7df935a34919))
* write the recipes a grocery line came from into the Pantry item description ([d2aaf16](https://github.com/AdamArcane/obsidian-recipebox/commit/d2aaf16dcc5fe889899b51ace7c2838abae8adfc))
* add French interface localization with English fallback ([#37](https://github.com/AdamArcane/obsidian-recipebox/issues/37)) ([b977a3e](https://github.com/AdamArcane/obsidian-recipebox/commit/b977a3ed488b832ef71ea4dcadbf97bbe4090b7b))
* render wikilinks in section labels and recipe source ([#32](https://github.com/AdamArcane/obsidian-recipebox/issues/32)) ([77c8a4c](https://github.com/AdamArcane/obsidian-recipebox/commit/77c8a4cb8d5828fe3db284b8c730e1db6de7c4d2))

### Bug Fixes

* re-read the meal plan note when it changes on disk, so a plan synced from another device shows up ([#38](https://github.com/AdamArcane/obsidian-recipebox/issues/38)) ([55b4ac0](https://github.com/AdamArcane/obsidian-recipebox/commit/55b4ac09719accbbda7203efe5f6e25bdba44524))

## [0.4.0-beta.1](https://github.com/AdamArcane/obsidian-recipebox/compare/v0.4.0-beta.0...v0.4.0-beta.1) (2026-11-16)

### Features

* add French interface localization with English fallback ([#37](https://github.com/AdamArcane/obsidian-recipebox/issues/37)) ([b977a3e](https://github.com/AdamArcane/obsidian-recipebox/commit/b977a3ed488b832ef71ea4dcadbf97bbe4090b7b)), references [#36](https://github.com/AdamArcane/obsidian-recipebox/issues/36)

### Bug Fixes

* re-read the meal plan note when it changes on disk ([#38](https://github.com/AdamArcane/obsidian-recipebox/issues/38)) ([55b4ac0](https://github.com/AdamArcane/obsidian-recipebox/commit/55b4ac09719accbbda7203efe5f6e25bdba44524)), references [#34](https://github.com/AdamArcane/obsidian-recipebox/issues/34)

## [0.3.1-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.3.0...v0.3.1-beta.0) (2026-11-13)

### Features

* render wikilinks in section labels and recipe source ([#32](https://github.com/AdamArcane/obsidian-recipebox/issues/32)) ([77c8a4c](https://github.com/AdamArcane/obsidian-recipebox/commit/77c8a4cb8d5828fe3db284b8c730e1db6de7c4d2))

## [0.4.0-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.3.0...0.4.0-beta.0) (2026-11-16)

### Features

* add opt-in two-way Pantry sync for the grocery list ([87ba8c2](https://github.com/AdamArcane/obsidian-recipebox/commit/87ba8c2b74d915808dd0d396b51590e88958dced))
* move Pantry settings under Integrations and send quantity separately ([8a85a08](https://github.com/AdamArcane/obsidian-recipebox/commit/8a85a089b444a434f43165ef9134ab19d6ee3076))
* sync Pantry name and quantity edits in both directions ([d2179ed](https://github.com/AdamArcane/obsidian-recipebox/commit/d2179ed1c6624f6c9b2455b31c0d7df935a34919))
* write source recipe names into the Pantry item description ([d2aaf16](https://github.com/AdamArcane/obsidian-recipebox/commit/d2aaf16dcc5fe889899b51ace7c2838abae8adfc))

## [0.3.1-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.3.0...0.3.1-beta.0) (2026-11-13)

### Features

* render wikilinks in section labels and recipe source ([#32](https://github.com/AdamArcane/obsidian-recipebox/issues/32)) ([77c8a4c](https://github.com/AdamArcane/obsidian-recipebox/commit/77c8a4cb8d5828fe3db284b8c730e1db6de7c4d2))

## [0.3.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.2.2...0.3.0) (2026-10-31)

### Features

* add image storage location settings and update image handling logic ([2df5f12](https://github.com/AdamArcane/obsidian-recipebox/commit/2df5f12cef5d0a6a9f5f7e43f067be036a05b6d7))
* add option to download recipe images on import ([0cb4f44](https://github.com/AdamArcane/obsidian-recipebox/commit/0cb4f4446c610555ef65927e1e8f2e25c06d4f6e))
* add preserve name case option for ingredient parsing and localise decimal separators ([99bc81b](https://github.com/AdamArcane/obsidian-recipebox/commit/99bc81b882f0eb58fac95c498f253706886a223c))
* enhance image handling in recipe body parser and add tests for non-image embeds ([afd10dd](https://github.com/AdamArcane/obsidian-recipebox/commit/afd10dda418cfd22c439ad4541695e5848b6585a))

### Bug Fixes

* image lookup in the recipe view skips embeds that are not images, such as PDFs (#26)
* step numbers in the recipe view are readable on themes with a dark accent colour (#30)
* the grocery list action bar no longer leaves a gap at the top on mobile (#29)
* ingredient and alternate units keep the casing of the note or unit mapping (#30)

## [0.2.2](https://github.com/AdamArcane/obsidian-recipebox/compare/0.2.1...0.2.2) (2026-10-02)

### Features

* implement bulk recipe import functionality ([820f03d](https://github.com/AdamArcane/obsidian-recipebox/commit/820f03d50686e24737c9562260d90ad815ba88ea))
* add support for wikilinks with hover previews and link handling in recipe view ([998d209](https://github.com/AdamArcane/obsidian-recipebox/commit/998d209b38bc8f53dffff925ada789e519d83754))

## [0.2.1](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.12...0.2.1) (2026-10-02)

### Features

* add edit recipe modal and form for in-place editing of recipes ([920c59c](https://github.com/AdamArcane/obsidian-recipebox/commit/920c59ce34b19baea5463513d094fb3258f78b16))
* enhance recipe editing capabilities and documentation ([2442629](https://github.com/AdamArcane/obsidian-recipebox/commit/244262963a3ebccf491f7db3f2f29841e7c49b1c))
* update minimum app version to 1.13.0 ([54fa742](https://github.com/AdamArcane/obsidian-recipebox/commit/54fa74268e4242acea077ec3d7bb066c76995d2b))
* enhance quantity formatting to support decimals for metric units and implement ingredient range handling in parsing and rendering ([bafa749](https://github.com/AdamArcane/obsidian-recipebox/commit/bafa7493314119bbc7ecdc53c556f5449497dda7))
* add support for ingredient ranges and second measures in parsing and scaling ([1236aaa](https://github.com/AdamArcane/obsidian-recipebox/commit/1236aaa456f7443dfa241565c015df07d3e2f13c))
* implement support for ingredient ranges and second measures across parsing, scaling, and exports ([7ab5c86](https://github.com/AdamArcane/obsidian-recipebox/commit/7ab5c86300836f91d1054fe181cad9af5eb184f6))
* update quantity formatting to include unit in exports and ingredient checklist; add tests for metric unit formatting ([2fe6a0f](https://github.com/AdamArcane/obsidian-recipebox/commit/2fe6a0f3825ffd87be431f7db17922633f90b0f6))
* enhance field filter functionality and improve stats row rendering ([4d61828](https://github.com/AdamArcane/obsidian-recipebox/commit/4d6182849f248a233751e45c8bed60bb6eae685f))
* enhance ingredient parsing with multi-filler word support and unit normalization ([3a039d4](https://github.com/AdamArcane/obsidian-recipebox/commit/3a039d4bb8cc295b18a68e580d320bd7eb129cdc))
* implement localized ingredient unit mappings and filler word settings ([4a082b3](https://github.com/AdamArcane/obsidian-recipebox/commit/4a082b3ae5c868bffbc0befb627093f4e3b4328f))

## [0.1.13-beta.5](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.13-beta.4...0.1.13-beta.5) (2026-10-02)

### Features

* add edit recipe modal and form for in-place editing of recipes ([920c59c](https://github.com/AdamArcane/obsidian-recipebox/commit/920c59ce34b19baea5463513d094fb3258f78b16))
* enhance recipe editing capabilities and documentation ([2442629](https://github.com/AdamArcane/obsidian-recipebox/commit/244262963a3ebccf491f7db3f2f29841e7c49b1c))

## [0.1.13-beta.4](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.13-beta.2...0.1.13-beta.4) (2026-10-01)

### Features

* update minimum app version to 1.13.0 ([54fa742](https://github.com/AdamArcane/obsidian-recipebox/commit/54fa74268e4242acea077ec3d7bb066c76995d2b))

## [0.1.13-beta.3](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.13-beta.2...0.1.13-beta.3) (2026-10-01)

### Features

* update minimum app version to 1.13.0 ([54fa742](https://github.com/AdamArcane/obsidian-recipebox/commit/54fa74268e4242acea077ec3d7bb066c76995d2b))

## [0.1.13-beta.2](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.13-beta.1...0.1.13-beta.2) (2026-10-01)

### Features

* enhance quantity formatting to support decimals for metric units and implement ingredient range handling in parsing and rendering ([bafa749](https://github.com/AdamArcane/obsidian-recipebox/commit/bafa7493314119bbc7ecdc53c556f5449497dda7))

## [0.1.13-beta.1](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.13-beta.0...0.1.13-beta.1) (2026-10-01)

### Features

* add support for ingredient ranges and second measures in parsing and scaling ([1236aaa](https://github.com/AdamArcane/obsidian-recipebox/commit/1236aaa456f7443dfa241565c015df07d3e2f13c))
* implement support for ingredient ranges and second measures across parsing, scaling, and exports ([7ab5c86](https://github.com/AdamArcane/obsidian-recipebox/commit/7ab5c86300836f91d1054fe181cad9af5eb184f6))
* update quantity formatting to include unit in exports and ingredient checklist; add tests for metric unit formatting ([2fe6a0f](https://github.com/AdamArcane/obsidian-recipebox/commit/2fe6a0f3825ffd87be431f7db17922633f90b0f6))

## [0.1.13-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.12...0.1.13-beta.0) (2026-10-01)

### Features

* enhance field filter functionality and improve stats row rendering ([4d61828](https://github.com/AdamArcane/obsidian-recipebox/commit/4d6182849f248a233751e45c8bed60bb6eae685f))
* enhance ingredient parsing with multi-filler word support and unit normalization ([3a039d4](https://github.com/AdamArcane/obsidian-recipebox/commit/3a039d4bb8cc295b18a68e580d320bd7eb129cdc))
* implement localized ingredient unit mappings and filler word settings ([4a082b3](https://github.com/AdamArcane/obsidian-recipebox/commit/4a082b3ae5c868bffbc0befb627093f4e3b4328f))

## [0.1.12](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.12-beta.4...0.1.12) (2026-09-08)

## [0.1.12-beta.4](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.12-beta.2...0.1.12-beta.4) (2026-09-08)

### Features

* enhance gallery filter functionality with property filters ([4ab2457](https://github.com/AdamArcane/obsidian-recipebox/commit/4ab2457af78e7238d620df9b9063eeb94f502b10))
* Implement Add Recipe form with import functionality ([b85f975](https://github.com/AdamArcane/obsidian-recipebox/commit/b85f9759eec5b37f5119cc39fa97009fb91d38da))
* **import:** rework recipe import process with manual entry option and enhanced UI ([c107435](https://github.com/AdamArcane/obsidian-recipebox/commit/c1074354d2770731cc6a3ba819e0178b48f93e34))

### Bug Fixes

* update discussion URL in issue template and remove outdated notes from CLAUDE.md ([cfe864b](https://github.com/AdamArcane/obsidian-recipebox/commit/cfe864bb8ca0e9915ba625f18b0318fcbe8741d1))

## [0.1.12-beta.3](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.12-beta.2...0.1.12-beta.3) (2026-09-08)

### Features

* enhance gallery filter functionality with property filters ([4ab2457](https://github.com/AdamArcane/obsidian-recipebox/commit/4ab2457af78e7238d620df9b9063eeb94f502b10))
* Implement Add Recipe form with import functionality ([b85f975](https://github.com/AdamArcane/obsidian-recipebox/commit/b85f9759eec5b37f5119cc39fa97009fb91d38da))
* **import:** rework recipe import process with manual entry option and enhanced UI ([c107435](https://github.com/AdamArcane/obsidian-recipebox/commit/c1074354d2770731cc6a3ba819e0178b48f93e34))

### Bug Fixes

* update discussion URL in issue template and remove outdated notes from CLAUDE.md ([cfe864b](https://github.com/AdamArcane/obsidian-recipebox/commit/cfe864bb8ca0e9915ba625f18b0318fcbe8741d1))

## [0.1.12-beta.2](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.12-beta.1...0.1.12-beta.2) (2026-09-04)

### Features

* **nutrition:** implement editable nutrition fields with modal for updates ([3474ed3](https://github.com/AdamArcane/obsidian-recipebox/commit/3474ed3f3117420d0c839ff1d90ced31dc4d78d3))

## [0.1.12-beta.1](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.12-beta.0...0.1.12-beta.1) (2026-08-29)

### Features

* **timer:** Added ability to create ad-hoc timers, from either the command pallette or a new button in trhe instructions section ([3a3d759](https://github.com/AdamArcane/obsidian-recipebox/commit/3a3d7598e5342d899b7d95cfa7459b96ee4195de))

## [0.1.12-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.11...0.1.12-beta.0) (2026-08-29)

## [0.1.11](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.11-beta.0...0.1.11) (2026-08-08)

### Features

* **meal-plan:** implement multi-day recipe placement in meal plan modal ([83394c3](https://github.com/AdamArcane/obsidian-recipebox/commit/83394c3f88bcdfad22e3c41f4acc5c0df5df5877))

### Bug Fixes

* **ci:** sync lockfile for npm 10 esbuild resolution ([f82687e](https://github.com/AdamArcane/obsidian-recipebox/commit/f82687e23bc8c50bde3b8eb540580560efd131bb))

## [0.1.11-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.10...0.1.11-beta.0) (2026-08-08)

### Features

* **settings:** refactor settings sections to use declarative rendering and improve layout ([40cb90d](https://github.com/AdamArcane/obsidian-recipebox/commit/40cb90d54fc1de070fafc88ad885f8a9c6d67754))

### Bug Fixes

* add undici override ([29f8603](https://github.com/AdamArcane/obsidian-recipebox/commit/29f8603c8fadb946c1636c5a36f3ebe863ae4cd9))
* **docs:** update references to 'dev' branch to 'development' in CONTRIBUTING.md and release script ([d905304](https://github.com/AdamArcane/obsidian-recipebox/commit/d9053045f441613929d7f5d8d65f9aa5c7acbab9))
* **release:** preserve manifest version when running npm version ([fc4129d](https://github.com/AdamArcane/obsidian-recipebox/commit/fc4129df18511e7f82aba45ce5a7af5d916ae362))

## [0.1.10](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.10-beta.3...0.1.10) (2026-08-07)

## [0.1.10-beta.3](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.10-beta.2...0.1.10-beta.3) (2026-08-01)

### Features

* **parser:** let a section heading end a RecipeMD method ([a340581](https://github.com/AdamArcane/obsidian-recipebox/commit/a340581c9ae6bf832bfdd4308b651da02572b752))
* **recipe-view:** show the source link on desktop ([306e4d1](https://github.com/AdamArcane/obsidian-recipebox/commit/306e4d179588d2abdc77ed1d2b44456e0be2a24f))
* **settings:** add a toggle for the recipe source display ([23dc887](https://github.com/AdamArcane/obsidian-recipebox/commit/23dc887e03e75993b8d5859b8a3f5a03ab5679ca))

### Bug Fixes

* **recipe-view:** stop a non-URL source from breaking the mobile Info tab ([5ab9681](https://github.com/AdamArcane/obsidian-recipebox/commit/5ab9681e74d382a5add89f209e03709bd54c3cdb))

## [0.1.10-beta.2](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.10-beta.1...0.1.10-beta.2) (2026-07-31)

## [0.1.10-beta.1](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.10-beta.0...0.1.10-beta.1) (2026-07-31)

### Features

* **parser:** read ingredients from a RecipeMD block when no heading exists ([f9df939](https://github.com/AdamArcane/obsidian-recipebox/commit/f9df939179b2b28b2a5f784f7b54aedd57ffd129))
* **parser:** treat a RecipeMD note's method as instructions ([ec0c63b](https://github.com/AdamArcane/obsidian-recipebox/commit/ec0c63b9f10b8d99017915018fdaa8aa821e0089))

### Bug Fixes

* **parser:** follow RecipeMD on ingredient groups and the closing break ([fce288f](https://github.com/AdamArcane/obsidian-recipebox/commit/fce288f3d9d811548d0e962f6203f263c8c6c238))
* **parser:** RecipeMD decimal notation and linked ingredient names ([0ab1947](https://github.com/AdamArcane/obsidian-recipebox/commit/0ab1947057e0ecdbbd4a82652fe13325193b31f6))

## [0.1.10-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.9...0.1.10-beta.0) (2026-07-31)

### Bug Fixes

* **parser:** strip paired single-asterisk emphasis from ingredient lines ([16796ca](https://github.com/AdamArcane/obsidian-recipebox/commit/16796cac753bcc918a3f6a93a1a8463d2aa3c52a))
* **tests:** build lastMade fixtures from local dates, not UTC ([23b2e26](https://github.com/AdamArcane/obsidian-recipebox/commit/23b2e2644bfd31b08fd26057c8c1a4ab1bc0dac9))

## [0.1.9](https://github.com/AdamArcane/obsidian-recipebox/compare/v0.1.9-beta.7...v0.1.9) (2026-07-21)

## [0.1.9-beta.7](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.9-beta.6...0.1.9-beta.7) (2026-07-21)

### Features

* add ability to disable the dashboard in the settings. ([9b7b0c3](https://github.com/AdamArcane/obsidian-recipebox/commit/9b7b0c3ebd423739bc5cad5dc7d2e8d07c66978b))
* add dashboard activity range setting and enhance dashboard view ([d975181](https://github.com/AdamArcane/obsidian-recipebox/commit/d97518103fe6514b3cd91c2f596c9127c795e594))
* add dashboard view with stats, meal plan, and grocery preview ([625d70f](https://github.com/AdamArcane/obsidian-recipebox/commit/625d70fbd4b219179a186ae419f951710e58ef40))

### Bug Fixes

* add sanity checks for recipe file detection ([2a53aed](https://github.com/AdamArcane/obsidian-recipebox/commit/2a53aedc545c31da60d5b2673682cbfc3950f827))
* improve release script clarity and error handling ([faf9154](https://github.com/AdamArcane/obsidian-recipebox/commit/faf9154222c5a41d2cb8579c7b7f2ac947244b3a))

## [0.1.9-beta.6](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.9-beta.5...0.1.9-beta.6) (2026-07-17)

### Bug Fixes

* detect and handle broken recipe image ([a072ac4](https://github.com/AdamArcane/obsidian-recipebox/commit/a072ac4234b7efe12979a3bc0c842ede1b6524c5))
* don't auto-open recipe view when switching to markdown ([bb38abd](https://github.com/AdamArcane/obsidian-recipebox/commit/bb38abd3296301eba4cd647c71f35a90f13a1476))

## [0.1.9-beta.5](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.9-beta.4...0.1.9-beta.5) (2026-07-17)

### Features

* add default recipe image setting and update image resolution logic ([8dd8f83](https://github.com/AdamArcane/obsidian-recipebox/commit/8dd8f83f21d9d74bab357693e88b9ae68b3d5a32))
* implement default recipe image handling in gallery and recipe views ([d6de379](https://github.com/AdamArcane/obsidian-recipebox/commit/d6de3795925da61528ae1c5a96b0ab6bb1a313da))

### Bug Fixes

* add default recipe image value ([3da261a](https://github.com/AdamArcane/obsidian-recipebox/commit/3da261a3900c57e747108b92250d80ff0aac8ad5))

## [0.1.9-beta.4](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.9-beta.3...0.1.9-beta.4) (2026-07-17)

### Bug Fixes

* use global createEl for anchor and canvas elements to avoid document restrictions ([1e6380e](https://github.com/AdamArcane/obsidian-recipebox/commit/1e6380e658185f771e1c33e3383e8040222f5fd6))

## [0.1.9-beta.3](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.9-beta.2...0.1.9-beta.3) (2026-07-17)

### Features

* enhance gallery view with stats row and improved search functionality ([518f635](https://github.com/AdamArcane/obsidian-recipebox/commit/518f6359cdf0c04909dc612426868d4d0457e347))

## [0.1.9-beta.2](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.9-beta.1...0.1.9-beta.2) (2026-07-16)

### Bug Fixes

* derive recipe-view auto-open from active view, not a timed leaf search ([86892d5](https://github.com/AdamArcane/obsidian-recipebox/commit/86892d53351ebf882a0664f5a36d2f3dabe5c43b))

## [0.1.9-beta.1](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.9-beta.0...0.1.9-beta.1) (2026-07-16)

### Bug Fixes

* replace createEl with createSpan and createFragment for consistency ([bbbc173](https://github.com/AdamArcane/obsidian-recipebox/commit/bbbc173ca6d21787083175ffa267cf9d58e9d980))

## [0.1.9-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.8...0.1.9-beta.0) (2026-07-16)

### Features

* add print button functionality to shared recipe HTML ([b69eb0a](https://github.com/AdamArcane/obsidian-recipebox/commit/b69eb0a8af61a4959669e0fbfc6c2a5ca7379b54))
* enhance gallery view with new modals and sorting options ([9adf410](https://github.com/AdamArcane/obsidian-recipebox/commit/9adf4102f62c2ae181693df6058abd8b86bd6266))
* initial implentation of the recipe gallery view ([45c8ce2](https://github.com/AdamArcane/obsidian-recipebox/commit/45c8ce246bb0cbff08cce4dd8c6a6bb1c6893124))

## [0.1.8](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.8-beta.0...0.1.8) (2026-07-15)

## [0.1.8-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.7...0.1.8-beta.0) (2026-07-15)

### Features

* Add comprehensive test coverage ([bafbc0e](https://github.com/AdamArcane/obsidian-recipebox/commit/bafbc0e7ffdf3f20e45745a4ca4ffc6b24cc9474))

## [0.1.7](https://github.com/AdamArcane/obsidian-recipebox/compare/v0.1.7-beta.3...v0.1.7) (2026-07-14)

## [0.1.7-beta.3](https://github.com/AdamArcane/obsidian-recipebox/compare/v0.1.7-beta.2...v0.1.7-beta.3) (2026-07-14)

### Features

* add support for optional notes section in recipe notes ([ba447f6](https://github.com/AdamArcane/obsidian-recipebox/commit/ba447f6bdf42c2ccebfdb039c5d02c84e95ef4de))

## [0.1.7-beta.2](https://github.com/AdamArcane/obsidian-recipebox/compare/v0.1.7-beta.1...v0.1.7-beta.2) (2026-07-14)

### Bug Fixes

* textarea autosizing with ResizeObserver for better responsiveness ([2d81dbf](https://github.com/AdamArcane/obsidian-recipebox/commit/2d81dbf1c9c7739032894211d5568eff909b2b3f))

## [0.1.7-beta.1](https://github.com/AdamArcane/obsidian-recipebox/compare/v0.1.7-beta.0...v0.1.7-beta.1) (2026-07-14)

### Features

* redesigned the import recipe preview ([831786e](https://github.com/AdamArcane/obsidian-recipebox/commit/831786e05e28d2ff76b0db52a31e9f7c12e8d409))

## [0.1.7-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.6...0.1.7-beta.0) (2026-07-14)

### Features

* add cheerio dependency and implement author fallback in recipe extraction ([89828f2](https://github.com/AdamArcane/obsidian-recipebox/commit/89828f2e323e2511f21719c506ea322378138fc7))
* add recipe sharing functionality ([3c1c416](https://github.com/AdamArcane/obsidian-recipebox/commit/3c1c416accb81e0d9ea936f8fc936ae34fd31394))
* add release scripts for minor and major version bumps ([965f75d](https://github.com/AdamArcane/obsidian-recipebox/commit/965f75da7c7be7df9271e23231b14febe5f382c6))
* better handle missing properties when importing recipes. ([63542ae](https://github.com/AdamArcane/obsidian-recipebox/commit/63542aea64118b350e19584a99e5f89c412bc572))
* enhance privacy so that extra recipe note data cannot be shared inadvertantly ([f8a99b7](https://github.com/AdamArcane/obsidian-recipebox/commit/f8a99b7a2f5a9088d6f729ea8e8bf199f327893f))
* scope recipe detection to configurable folders by default ([6e3ac09](https://github.com/AdamArcane/obsidian-recipebox/commit/6e3ac093df583bf9c67da0888703daf542ca2f30))
* Show more useful error message when import from URL fails ([0abe6f1](https://github.com/AdamArcane/obsidian-recipebox/commit/0abe6f1e86adc6103f961a54e319c85fa670f212))
* tweaks to the share modal and styles of the recipe output when sharing ([18d250a](https://github.com/AdamArcane/obsidian-recipebox/commit/18d250a8ca7ad4cd4599a56ebdfbdd4e4aaf0481))

## [0.1.6](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.5...0.1.6) (2026-07-10)

### Features

* Enhance recipe metadata handling with user-configurable property names ([8d2020c](https://github.com/AdamArcane/obsidian-recipebox/commit/8d2020cdc35583c504996feb89d80a7cd0d2ab94))
* export recipes in multiple formats including JSON, JSON-LD, and markdown variants ([bc80385](https://github.com/AdamArcane/obsidian-recipebox/commit/bc8038595fb174e5ac75ea645ae86c8adaae689c))

### Bug Fixes

* cleanup header badges settings ([830a759](https://github.com/AdamArcane/obsidian-recipebox/commit/830a75994493770f43616c75296d9443d3633025))

## [0.1.5](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.5-beta.3...0.1.5) (2026-07-09)

### Features

* add option to use the first image in the recipe note as the hero image if nothing found in the frontmatter property. ([96f5464](https://github.com/AdamArcane/obsidian-recipebox/commit/96f54648d740e1abe4d13b763c1917323a85f6e2))
* add responsive two-column layout for desktop recipe view ([9a16940](https://github.com/AdamArcane/obsidian-recipebox/commit/9a16940304cc08a1f7a3053e4abd641bd6c2bca1))

## [0.1.5-beta.3](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.5-beta.2...0.1.5-beta.3) (2026-07-09)

### Features

* add asset attestation step in release workflow ([e8835ae](https://github.com/AdamArcane/obsidian-recipebox/commit/e8835aeb2027d7f1eb4c30667c42f69ae35ed32d))
* easily schedule suggested recipes across days to the meal plan using the meal suggester, which is now a dedicated button in the meal plan view. ([961bd05](https://github.com/AdamArcane/obsidian-recipebox/commit/961bd054d73090dcb06dc410f62356cac5484c23))
* refactor date formatting in resolveNotePath function to use a dedicated formatter ([dbcf1a6](https://github.com/AdamArcane/obsidian-recipebox/commit/dbcf1a630b3f7238c86b72090598b1a81ebbc98e))

## [0.1.5-beta.2](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.5-beta.1...0.1.5-beta.2) (2026-07-08)

### Features

* enhance release process with changelog integration and new dependencies ([d125e31](https://github.com/AdamArcane/obsidian-recipebox/commit/d125e31f78cb3ac9732016ab787c69eaa3e55b08))

## [0.1.5-beta.1](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.4...0.1.5-beta.1) (2026-07-08)

### Features

* update release process for stable versioning and add beta release script ([f17d9f4](https://github.com/AdamArcane/obsidian-recipebox/commit/f17d9f42e0c01f28bf099bf4ea1cefa4e6095d5a))

## [0.1.4](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.3...0.1.4) (2026-07-08)

### Features

* enhance expression evaluator for better arithmetic handling ([1abe948](https://github.com/AdamArcane/obsidian-recipebox/commit/1abe948a958e7ad1169dabebcee132a9d8ad2df5))
* added ability to use moment.js tokens in the meal plan and grocery list note paths ([35ade84](https://github.com/AdamArcane/obsidian-recipebox/commit/35ade84a9b91cd4e718b35de17bce6600f6ec710))
* Enhance meal planning with custom meal entries and leftovers support ([0901bed](https://github.com/AdamArcane/obsidian-recipebox/commit/0901bed3d2e8075320d8980cd36bfced030244a3))
* enhance release process with stable versioning and branch detection ([8895461](https://github.com/AdamArcane/obsidian-recipebox/commit/8895461421692082d0f2c915d90a96788f20be1f))

## [0.1.3](https://github.com/AdamArcane/obsidian-recipebox/compare/0.1.2...0.1.3) (2026-07-03)

### Bug Fixes

* revert version number to 0.1.2 in manifest.json ([4d9438c](https://github.com/AdamArcane/obsidian-recipebox/commit/4d9438cb3a8f368901589d1b40ae6ad4172960cb))
* revert version number to 0.1.2 in package.json and package-lock.json ([52452f8](https://github.com/AdamArcane/obsidian-recipebox/commit/52452f83e2eaada2a2f72b147124041694d1ac54))

## [0.1.2](https://github.com/AdamArcane/obsidian-recipebox/compare/v0.1.1-beta.0...0.1.2) (2026-07-01)

## [0.1.1-beta.0](https://github.com/AdamArcane/obsidian-recipebox/compare/2114cbb1f76f1f35a1fb3b486c1cdee91bd2bf04...v0.1.1-beta.0) (2026-07-01)

### Features

* add cook mode with wake lock functionality to recipe view ([97fcca9](https://github.com/AdamArcane/obsidian-recipebox/commit/97fcca90a6f5a1c2514505ec6b248dc6ab62ae37))
* enhance ingredient rendering with markdown support and styling ([dfadb1c](https://github.com/AdamArcane/obsidian-recipebox/commit/dfadb1c4e7d3ccc176c4d821fda6f8db5fa3ea7a))
* implement meal suggester with scoring and filtering logic ([2114cbb](https://github.com/AdamArcane/obsidian-recipebox/commit/2114cbb1f76f1f35a1fb3b486c1cdee91bd2bf04))

### Bug Fixes

* update release workflow to remove branch restriction and handle pre-release tags ([df6f788](https://github.com/AdamArcane/obsidian-recipebox/commit/df6f7889d762f91e7666fc4c1ec4e3cc058482bd))
