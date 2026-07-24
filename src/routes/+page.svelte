<!--
@component
Landing page: headline, tagline and calls to action into the two core features.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { _ } from 'svelte-i18n';
	import { PrimaryButton, SecondaryButton } from '$lib';
</script>

<section class="mx-auto max-w-2xl py-12 text-center">
	<h1 class="text-3xl font-bold tracking-tight sm:text-4xl">{$_('home.title')}</h1>
	<p class="mt-4 text-lg text-content-secondary">{$_('home.subtitle')}</p>

	<div class="mt-8 flex flex-wrap justify-center gap-4">
		<PrimaryButton type="link" href={resolve('/species')}>
			{$_('home.browseSpecies')}
		</PrimaryButton>
		<SecondaryButton type="link" href={resolve('/compatibility')}>
			{$_('home.checkCompatibility')}
		</SecondaryButton>
	</div>
</section>
