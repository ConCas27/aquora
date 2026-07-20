// Public surface of the `$lib` module. Import shared code from `$lib` rather
// than reaching into deep paths, e.g. `import { checkCompatibility } from '$lib'`.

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
