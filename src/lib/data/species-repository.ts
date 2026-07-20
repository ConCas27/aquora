import type { Species } from '$lib/domain/species/types';
import { speciesSeed } from './species.seed';

/**
 * Data-access seam for species.
 *
 * The rest of the app depends only on this interface, never on where the data
 * actually comes from. Today it is served from static seed data bundled with
 * the app; when the dedicated API is ready, add an `HttpSpeciesRepository` that
 * calls it and swap the exported `speciesRepository` instance below — no page,
 * component or store needs to change.
 *
 * Methods are async on purpose so that swap stays transparent to callers.
 */
export interface SpeciesRepository {
	list(): Promise<Species[]>;
	getById(id: string): Promise<Species | undefined>;
}

/** In-memory implementation backed by the static seed data. */
class LocalSpeciesRepository implements SpeciesRepository {
	async list(): Promise<Species[]> {
		return speciesSeed;
	}

	async getById(id: string): Promise<Species | undefined> {
		return speciesSeed.find((species) => species.id === id);
	}
}

// The single instance the app consumes. This is the one line to change when
// the backend arrives:
//   export const speciesRepository = new HttpSpeciesRepository(env.API_BASE_URL);
export const speciesRepository: SpeciesRepository = new LocalSpeciesRepository();
