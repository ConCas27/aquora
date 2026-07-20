import type { Species } from '$lib/domain/species/types';

/**
 * Static seed data used while the app has no backend.
 *
 * This is a small, hand-curated sample — NOT a complete database. It exists so
 * the UI has something real to render and so the compatibility engine can be
 * exercised end to end. When the dedicated API lands, this file goes away and
 * `HttpSpeciesRepository` replaces `LocalSpeciesRepository` (see
 * `./species-repository.ts`); nothing else in the app should need to change.
 *
 * Figures are approximate, community-care guidelines and should be reviewed by
 * a domain expert before being treated as authoritative.
 */
export const speciesSeed: Species[] = [
	{
		id: 'guppy',
		kind: 'fish',
		commonName: 'Guppy',
		scientificName: 'Poecilia reticulata',
		waterType: 'freshwater',
		temperament: 'peaceful',
		water: {
			temperatureC: { min: 22, max: 28 },
			ph: { min: 6.8, max: 7.8 },
			hardnessDGH: { min: 8, max: 12 }
		},
		minTankSizeL: 40,
		adultSizeCm: 5,
		minGroupSize: 3
	},
	{
		id: 'neon-tetra',
		kind: 'fish',
		commonName: 'Neon Tetra',
		scientificName: 'Paracheirodon innesi',
		waterType: 'freshwater',
		temperament: 'peaceful',
		water: {
			temperatureC: { min: 20, max: 26 },
			ph: { min: 6.0, max: 7.0 },
			hardnessDGH: { min: 1, max: 10 }
		},
		minTankSizeL: 60,
		adultSizeCm: 4,
		minGroupSize: 6
	},
	{
		id: 'betta',
		kind: 'fish',
		commonName: 'Siamese Fighting Fish',
		scientificName: 'Betta splendens',
		waterType: 'freshwater',
		temperament: 'aggressive',
		water: {
			temperatureC: { min: 24, max: 30 },
			ph: { min: 6.0, max: 7.5 },
			hardnessDGH: { min: 3, max: 12 }
		},
		minTankSizeL: 20,
		adultSizeCm: 7,
		minGroupSize: 1
	},
	{
		id: 'corydoras',
		kind: 'fish',
		commonName: 'Bronze Corydoras',
		scientificName: 'Corydoras aeneus',
		waterType: 'freshwater',
		temperament: 'peaceful',
		water: {
			temperatureC: { min: 22, max: 26 },
			ph: { min: 6.0, max: 7.5 },
			hardnessDGH: { min: 2, max: 12 }
		},
		minTankSizeL: 60,
		adultSizeCm: 7,
		minGroupSize: 6
	},
	{
		id: 'amano-shrimp',
		kind: 'invertebrate',
		commonName: 'Amano Shrimp',
		scientificName: 'Caridina multidentata',
		waterType: 'freshwater',
		temperament: 'peaceful',
		water: {
			temperatureC: { min: 18, max: 27 },
			ph: { min: 6.5, max: 7.5 },
			hardnessDGH: { min: 6, max: 12 }
		},
		minTankSizeL: 40,
		adultSizeCm: 5,
		minGroupSize: 3
	},
	{
		id: 'java-fern',
		kind: 'plant',
		commonName: 'Java Fern',
		scientificName: 'Leptochilus pteropus',
		waterType: 'freshwater',
		temperament: 'peaceful',
		water: {
			temperatureC: { min: 18, max: 28 },
			ph: { min: 6.0, max: 7.5 }
		}
	}
];
