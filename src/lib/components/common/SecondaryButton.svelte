<!--
@component
Low-emphasis control for a secondary action alongside a {@link PrimaryButton}
(outlined, no fill). Set `type="link"` to render an `<a>` (e.g. a secondary
navigation CTA) or leave the default `type="button"` for a `<button>`.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	type LinkProps = { type: 'link'; href: string } & Omit<
		HTMLAnchorAttributes,
		'class' | 'href' | 'type'
	>;
	type ButtonProps = { type?: 'button' } & Omit<HTMLButtonAttributes, 'class' | 'type'>;

	interface Props {
		/** Button/link content. */
		children: Snippet;
		/**
		 * Extra classes appended after the component's defaults.
		 *
		 * @remarks
		 * Utility classes have equal specificity in Tailwind, so a class here only
		 * overrides a default that resolves later in the generated stylesheet.
		 * Prefer classes touching properties the defaults don't set (e.g. `w-full`)
		 * for a guaranteed effect.
		 */
		classNames?: string;
	}

	let {
		children,
		classNames = '',
		type = 'button',
		...rest
	}: Props & (LinkProps | ButtonProps) = $props();
</script>

{#if type === 'link'}
	{@const linkRest = rest as Omit<LinkProps, 'type'>}
	<a
		{...linkRest}
		class="rounded-lg border border-border-input px-5 py-2.5 font-medium transition-colors hover:bg-surface-muted {classNames}"
	>
		{@render children()}
	</a>
{:else}
	{@const buttonRest = rest as Omit<ButtonProps, 'type'>}
	<button
		type="button"
		{...buttonRest}
		class="rounded-lg border border-border-input px-5 py-2.5 font-medium transition-colors hover:bg-surface-muted {classNames}"
	>
		{@render children()}
	</button>
{/if}
