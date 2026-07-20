<!--
@component
Compatibility checker page: the user selects two or more species and sees the
combined verdict from the compatibility engine, plus the reasons per pair.
-->
<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { checkCompatibility, type CompatibilityLevel } from '$lib';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	/** Ids of the currently selected species. */
	let selectedIds = $state<string[]>([]);

	/** The species objects matching {@link selectedIds}. */
	const selected = $derived(data.species.filter((s) => selectedIds.includes(s.id)));

	/** Live compatibility report recomputed whenever the selection changes. */
	const report = $derived(checkCompatibility(selected));

	/** Maps each verdict level to its translation key and Tailwind color classes. */
	const LEVEL_STYLES: Record<CompatibilityLevel, { key: string; class: string }> = {
		compatible: {
			key: 'compatibility.compatible',
			class: 'bg-success-soft text-success-soft-fg'
		},
		caution: {
			key: 'compatibility.caution',
			class: 'bg-warning-soft text-warning-soft-fg'
		},
		incompatible: {
			key: 'compatibility.incompatible',
			class: 'bg-danger-soft text-danger-soft-fg'
		}
	};

	/**
	 * Adds or removes a species from the current selection.
	 *
	 * @param id - The species id to toggle.
	 */
	function toggle(id: string) {
		selectedIds = selectedIds.includes(id)
			? selectedIds.filter((x) => x !== id)
			: [...selectedIds, id];
	}
</script>

<h1 class="text-2xl font-bold">{$_('compatibility.title')}</h1>
<p class="mt-1 text-content-secondary">{$_('compatibility.subtitle')}</p>

<div class="mt-6 grid gap-8 md:grid-cols-2">
	<fieldset class="grid gap-2">
		{#each data.species as species (species.id)}
			<label class="flex items-center gap-3 rounded-lg border border-border p-3">
				<input
					type="checkbox"
					checked={selectedIds.includes(species.id)}
					onchange={() => toggle(species.id)}
				/>
				<span>
					<span class="font-medium">{species.commonName}</span>
					<span class="block text-sm text-content-muted italic">{species.scientificName}</span>
				</span>
			</label>
		{/each}
	</fieldset>

	<div>
		<h2 class="text-sm font-semibold tracking-wide text-content-muted uppercase">
			{$_('compatibility.result')}
		</h2>
		{#if selected.length < 2}
			<p class="mt-2 text-content-muted">{$_('compatibility.subtitle')}</p>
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
					<li class="rounded-md border border-border p-2">
						<span class="font-medium">{pair.a} ↔ {pair.b}</span>
						<span class="ml-2 text-content-muted">
							{pair.reasons.map((r) => r.code).join(', ')}
						</span>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</div>
