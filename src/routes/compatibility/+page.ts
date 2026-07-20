import { speciesRepository } from '$lib';
import type { PageLoad } from './$types';

/**
 * Loads every species so the compatibility checker can offer them for selection.
 *
 * @returns The full list of species keyed as `species`.
 */
export const load: PageLoad = async () => {
	const species = await speciesRepository.list();
	return { species };
};
