<!--
@component
Species browse page: a searchable grid of species cards linking to each
species' detail page.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { _ } from 'svelte-i18n';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	/** Current free-text search query. */
	let query = $state('');

	/** Species matching {@link query}, filtered case-insensitively over names. */
	const filtered = $derived(
		data.species.filter((s) => {
			const q = query.trim().toLowerCase();
			if (!q) return true;
			return s.commonName.toLowerCase().includes(q) || s.scientificName.toLowerCase().includes(q);
		})
	);
</script>

<h1 class="text-2xl font-bold">{$_('species.listTitle')}</h1>
<p class="mt-1 text-slate-600 dark:text-slate-300">{$_('species.listSubtitle')}</p>

<input
	type="search"
	bind:value={query}
	placeholder={$_('species.searchPlaceholder')}
	class="mt-4 w-full max-w-sm rounded-md border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800"
/>

{#if filtered.length === 0}
	<p class="mt-8 text-slate-500">{$_('species.empty')}</p>
{:else}
	<ul class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each filtered as species (species.id)}
			<li>
				<a
					href={resolve('/species/[slug]', { slug: species.id })}
					class="block h-full rounded-lg border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
				>
					<h2 class="font-semibold">{species.commonName}</h2>
					<p class="text-sm text-slate-500 italic">{species.scientificName}</p>
					<span
						class="mt-2 inline-block rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800 dark:bg-teal-900 dark:text-teal-200"
					>
						{species.kind}
					</span>
				</a>
			</li>
		{/each}
	</ul>
{/if}
