<!--
@component
Species detail page: shows a single species' names and care facts as a
definition list.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { _ } from 'svelte-i18n';
	import { formatRange } from '$lib/utils/format';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	/** The species being displayed, from the page load. */
	const species = $derived(data.species);

	/** `(label key, value)` pairs rendered as the care-facts definition list. */
	const facts = $derived([
		{ key: 'species.waterType', value: species.waterType },
		{ key: 'species.temperament', value: species.temperament },
		{ key: 'species.temperatureRange', value: formatRange(species.water.temperatureC, '°C') },
		{ key: 'species.phRange', value: formatRange(species.water.ph) },
		...(species.minTankSizeL
			? [{ key: 'species.minTankSize', value: `${species.minTankSizeL} L` }]
			: [])
	]);
</script>

<a href={resolve('/species')} class="text-sm text-teal-600 hover:underline dark:text-teal-400">
	← {$_('common.backToList')}
</a>

<h1 class="mt-4 text-3xl font-bold">{species.commonName}</h1>
<p class="text-lg text-slate-500 italic">{species.scientificName}</p>

<dl class="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
	{#each facts as fact (fact.key)}
		<div class="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
			<dt class="text-xs tracking-wide text-slate-500 uppercase">{$_(fact.key)}</dt>
			<dd class="mt-1 font-medium capitalize">{fact.value}</dd>
		</div>
	{/each}
</dl>
