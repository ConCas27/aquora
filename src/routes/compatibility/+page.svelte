<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { checkCompatibility, type CompatibilityLevel } from '$lib';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// Ids of the currently selected species.
	let selectedIds = $state<string[]>([]);

	const selected = $derived(data.species.filter((s) => selectedIds.includes(s.id)));
	const report = $derived(checkCompatibility(selected));

	// Map the engine's verdict to a translated label and a color treatment.
	const LEVEL_STYLES: Record<CompatibilityLevel, { key: string; class: string }> = {
		compatible: {
			key: 'compatibility.compatible',
			class: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
		},
		caution: {
			key: 'compatibility.caution',
			class: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
		},
		incompatible: {
			key: 'compatibility.incompatible',
			class: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
		}
	};

	function toggle(id: string) {
		selectedIds = selectedIds.includes(id)
			? selectedIds.filter((x) => x !== id)
			: [...selectedIds, id];
	}
</script>

<h1 class="text-2xl font-bold">{$_('compatibility.title')}</h1>
<p class="mt-1 text-slate-600 dark:text-slate-300">{$_('compatibility.subtitle')}</p>

<div class="mt-6 grid gap-8 md:grid-cols-2">
	<fieldset class="grid gap-2">
		{#each data.species as species (species.id)}
			<label
				class="flex items-center gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700"
			>
				<input
					type="checkbox"
					checked={selectedIds.includes(species.id)}
					onchange={() => toggle(species.id)}
				/>
				<span>
					<span class="font-medium">{species.commonName}</span>
					<span class="block text-sm text-slate-500 italic">{species.scientificName}</span>
				</span>
			</label>
		{/each}
	</fieldset>

	<div>
		<h2 class="text-sm font-semibold tracking-wide text-slate-500 uppercase">
			{$_('compatibility.result')}
		</h2>
		{#if selected.length < 2}
			<p class="mt-2 text-slate-500">{$_('compatibility.subtitle')}</p>
		{:else}
			<span
				class="mt-2 inline-block rounded-full px-3 py-1 text-sm font-semibold {LEVEL_STYLES[
					report.level
				].class}"
			>
				{$_(LEVEL_STYLES[report.level].key)}
			</span>

			<ul class="mt-4 space-y-2 text-sm">
				{#each report.pairs.filter((p) => p.reasons.length > 0) as pair (pair.a + pair.b)}
					<li class="rounded-md border border-slate-200 p-2 dark:border-slate-700">
						<span class="font-medium">{pair.a} ↔ {pair.b}</span>
						<span class="ml-2 text-slate-500">
							{pair.reasons.map((r) => r.code).join(', ')}
						</span>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</div>
