import { speciesRepository } from '$lib';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const species = await speciesRepository.list();
	return { species };
};
