<!--
@component
Root layout: the app shell (header + main content area) wrapping every page.
-->
<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/layout/Header.svelte';
	import { theme } from '$lib';

	let { children } = $props();

	// Load the persisted theme once, then keep <html> in sync with the resolved
	// palette whenever the mode or the OS preference changes.
	theme.init();
	$effect(() => theme.apply());
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="flex min-h-screen flex-col bg-page text-content">
	<Header />
	<main class="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
		{@render children()}
	</main>
</div>
