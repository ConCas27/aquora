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

<header class="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
	<div class="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
		<a href={resolve('/')} class="text-lg font-bold text-teal-600 dark:text-teal-400">
			{$_('app.name')}
		</a>

		<nav class="flex items-center gap-4">
			{#each links as link (link.href)}
				<a
					href={link.href}
					class="text-sm font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400"
					class:text-teal-600={isActive(link.href)}
					class:dark:text-teal-400={isActive(link.href)}
					class:text-slate-600={!isActive(link.href)}
					class:dark:text-slate-300={!isActive(link.href)}
					aria-current={isActive(link.href) ? 'page' : undefined}
				>
					{$_(link.key)}
				</a>
			{/each}
			<LanguageSwitcher />
		</nav>
	</div>
</header>
