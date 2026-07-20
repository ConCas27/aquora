import { speciesRepository } from '$lib';
import type { PageLoad } from './$types';

/**
 * Loads every species for the browse/list page.
 *
 * @returns The full list of species keyed as `species`.
 */
export const load: PageLoad = async () => {
	const species = await speciesRepository.list();
	return { species };
};
