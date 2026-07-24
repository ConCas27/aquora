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

// Components
export { default as Header } from './components/layout/Header.svelte';
export { default as LanguageSwitcher } from './components/layout/LanguageSwitcher.svelte';
export { default as ThemeSwitcher } from './components/layout/ThemeSwitcher.svelte';
export { default as PrimaryButton } from './components/common/PrimaryButton.svelte';
export { default as SecondaryButton } from './components/common/SecondaryButton.svelte';
