<!--
@component
Dropdown that lets the user switch the active color theme (light, dark or
follow-system). Reflects the current choice and persists it via the shared
`theme` controller.
-->
<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { THEME_MODES, theme, type ThemeMode } from '$lib';

	/**
	 * Handles a change of the theme `<select>` and applies the new mode.
	 *
	 * @param event - The `change` event whose target holds the chosen mode.
	 */
	function onChange(event: Event) {
		const value = (event.currentTarget as HTMLSelectElement).value as ThemeMode;
		theme.set(value);
	}
</script>

<label class="flex items-center gap-2 text-sm">
	<span class="sr-only">{$_('theme.label')}</span>
	<select
		class="rounded-md border border-border-input bg-input py-1 pr-8 pl-2 text-content"
		value={theme.mode}
		onchange={onChange}
	>
		{#each THEME_MODES as mode (mode)}
			<option value={mode}>{$_(`theme.${mode}`)}</option>
		{/each}
	</select>
</label>
