<!--
@component
Landing page: headline, tagline and calls to action into the two core features.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { _ } from 'svelte-i18n';
</script>

<section class="mx-auto max-w-2xl py-12 text-center">
	<h1 class="text-4xl font-bold tracking-tight">{$_('home.title')}</h1>
	<p class="mt-4 text-lg text-slate-600 dark:text-slate-300">{$_('home.subtitle')}</p>

	<div class="mt-8 flex flex-wrap justify-center gap-4">
		<a
			href={resolve('/species')}
			class="rounded-lg bg-teal-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-teal-700"
		>
			{$_('home.browseSpecies')}
		</a>
		<a
			href={resolve('/compatibility')}
			class="rounded-lg border border-slate-300 px-5 py-2.5 font-medium transition-colors hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
		>
			{$_('home.checkCompatibility')}
		</a>
	</div>
</section>
