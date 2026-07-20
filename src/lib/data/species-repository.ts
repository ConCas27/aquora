import type { Species } from '$lib/domain/species/types';
import { speciesSeed } from './species.seed';

/**
 * Data-access seam for species.
 *
 * @remarks
 * The rest of the app depends only on this interface, never on where the data
 * actually comes from. Today it is served from static seed data bundled with
 * the app; when the dedicated API is ready, add an `HttpSpeciesRepository` that
 * calls it and swap the exported {@link speciesRepository} instance — no page,
 * component or store needs to change.
 *
 * Methods are asynchronous on purpose so that swap stays transparent to callers.
 */
export interface SpeciesRepository {
	/**
	 * Lists every available species.
	 *
	 * @returns All species known to the app.
	 */
	list(): Promise<Species[]>;

	/**
	 * Looks up a single species by its identifier.
	 *
	 * @param id - The species {@link Species.id} to find.
	 * @returns The matching species, or `undefined` if none exists.
	 */
	getById(id: string): Promise<Species | undefined>;
}

/**
 * {@link SpeciesRepository} implementation backed by the in-memory static seed
 * data. Used while the app has no backend.
 */
class LocalSpeciesRepository implements SpeciesRepository {
	/** {@inheritDoc SpeciesRepository.list} */
	async list(): Promise<Species[]> {
		return speciesSeed;
	}

	/** {@inheritDoc SpeciesRepository.getById} */
	async getById(id: string): Promise<Species | undefined> {
		return speciesSeed.find((species) => species.id === id);
	}
}

/**
 * The single repository instance the app consumes.
 *
 * @remarks
 * This is the one line to change when the backend arrives:
 *
 * ```ts
 * export const speciesRepository = new HttpSpeciesRepository(env.PUBLIC_API_BASE_URL);
 * ```
 */
export const speciesRepository: SpeciesRepository = new LocalSpeciesRepository();
