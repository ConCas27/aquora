<!--
@component
Top navigation bar: brand link, primary section links (with active-state
highlighting) and the language switcher.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { _ } from 'svelte-i18n';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import ThemeSwitcher from './ThemeSwitcher.svelte';

	/**
	 * Primary navigation links. `resolve()` makes the hrefs base-path aware and
	 * type-checks the route ids at build time.
	 */
	const links = [
		{ href: resolve('/'), key: 'nav.home' },
		{ href: resolve('/species'), key: 'nav.species' },
		{ href: resolve('/compatibility'), key: 'nav.compatibility' }
	];

	/**
	 * Determines whether a nav link points at the current section.
	 *
	 * @param href - The resolved link href to test against the current URL.
	 * @returns `true` when the link is active. The home link (`/`) matches only
	 * exactly; every other link matches by path prefix.
	 */
	function isActive(href: string): boolean {
		const path = page.url.pathname;
		return href === resolve('/') ? path === href : path.startsWith(href);
	}
</script>

<header class="border-b border-border bg-surface">
	<div
		class="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
	>
		<a href={resolve('/')} class="text-lg font-bold text-primary">
			{$_('app.name')}
		</a>

		<nav class="flex flex-wrap items-center gap-x-4 gap-y-2">
			{#each links as link (link.href)}
				<a
					href={link.href}
					class="text-sm font-medium transition-colors hover:text-primary"
					class:text-primary={isActive(link.href)}
					class:text-content-secondary={!isActive(link.href)}
					aria-current={isActive(link.href) ? 'page' : undefined}
				>
					{$_(link.key)}
				</a>
			{/each}
			<ThemeSwitcher />
			<LanguageSwitcher />
		</nav>
	</div>
</header>
