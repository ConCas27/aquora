/**
 * Public surface of the `$lib` module.
 *
 * @remarks
 * Import shared code from `$lib` rather than reaching into deep paths, e.g.
 * `import { checkCompatibility } from '$lib'`.
 *
 * @packageDocumentation
 */

// Domain types
export type {
	Species,
	SpeciesKind,
	WaterType,
	Temperament,
	WaterParameters,
	Range
} from './domain/species/types';
export type {
	CompatibilityLevel,
	CompatibilityReason,
	CompatibilityReport,
	PairCompatibility
} from './domain/compatibility/types';

// Domain logic
export { checkCompatibility, checkPair } from './domain/compatibility/engine';

// Data access
export { speciesRepository } from './data/species-repository';
export type { SpeciesRepository } from './data/species-repository';

// Theme
export { theme, isThemeMode, THEME_MODES, DEFAULT_THEME } from './theme/theme.svelte';
export type { ThemeMode, ResolvedTheme, ThemeController } from './theme/theme.svelte';

// Utils
export { formatRange } from './utils/format';
