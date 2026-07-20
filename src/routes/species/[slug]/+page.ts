import { error } from '@sveltejs/kit';
import { speciesRepository } from '$lib';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const species = await speciesRepository.getById(params.slug);
	if (!species) {
		error(404, 'Species not found');
	}
	return { species };
};
