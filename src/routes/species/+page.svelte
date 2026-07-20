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
<p class="mt-1 text-content-secondary">{$_('species.listSubtitle')}</p>

<input
	type="search"
	bind:value={query}
	placeholder={$_('species.searchPlaceholder')}
	class="mt-4 w-full max-w-sm rounded-md border border-border-input bg-input px-3 py-2"
/>

{#if filtered.length === 0}
	<p class="mt-8 text-content-muted">{$_('species.empty')}</p>
{:else}
	<ul class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each filtered as species (species.id)}
			<li>
				<a
					href={resolve('/species/[slug]', { slug: species.id })}
					class="block h-full rounded-lg border border-border bg-surface p-4 transition-shadow hover:shadow-md"
				>
					<h2 class="font-semibold">{species.commonName}</h2>
					<p class="text-sm text-content-muted italic">{species.scientificName}</p>
					<span
						class="mt-2 inline-block rounded-full bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary-soft-fg"
					>
						{species.kind}
					</span>
				</a>
			</li>
		{/each}
	</ul>
{/if}
