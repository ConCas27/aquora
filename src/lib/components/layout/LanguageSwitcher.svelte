<!--
@component
Dropdown that lets the user switch the active UI language. Renders one option
per supported locale and persists the choice via `setLocale`.
-->
<script lang="ts">
	import { locale, _ } from 'svelte-i18n';
	import { SUPPORTED_LOCALES, setLocale, type Locale } from '$lib/i18n';

	/** Human-readable names shown in the dropdown (endonyms). */
	const LOCALE_LABELS: Record<Locale, string> = {
		en: 'English',
		es: 'Español'
	};

	/**
	 * Handles a change of the language `<select>` and applies the new locale.
	 *
	 * @param event - The `change` event whose target holds the chosen locale.
	 */
	async function onChange(event: Event) {
		const value = (event.currentTarget as HTMLSelectElement).value as Locale;
		await setLocale(value);
	}
</script>

<label class="flex items-center gap-2 text-sm">
	<span class="sr-only">{$_('nav.language')}</span>
	<select
		class="rounded-md border border-border-input bg-input py-1 pr-8 pl-2 text-content"
		value={$locale}
		onchange={onChange}
	>
		{#each SUPPORTED_LOCALES as code (code)}
			<option value={code}>{LOCALE_LABELS[code]}</option>
		{/each}
	</select>
</label>
