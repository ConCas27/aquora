import { error } from '@sveltejs/kit';
import { speciesRepository } from '$lib';
import type { PageLoad } from './$types';

/**
 * Loads a single species for the detail page.
 *
 * @param event - The load event; `params.slug` is the species id from the URL.
 * @returns The matching species keyed as `species`.
 * @throws A 404 {@link @sveltejs/kit#error} when no species matches the slug.
 */
export const load: PageLoad = async ({ params }) => {
	const species = await speciesRepository.getById(params.slug);
	if (!species) {
		error(404, 'Species not found');
	}
	return { species };
};
