import type { Range } from '$lib/domain/species/types';

/**
 * Formats an inclusive numeric range as a display string.
 *
 * @param range - The inclusive range to format.
 * @param unit - Optional unit appended after the value (e.g. `'°C'`). Defaults
 * to an empty string, in which case no unit is shown.
 * @returns The range rendered as `"min–max unit"` (using an en dash).
 *
 * @example
 * ```ts
 * formatRange({ min: 22, max: 26 }, '°C'); // "22–26 °C"
 * formatRange({ min: 6.5, max: 7.5 });     // "6.5–7.5"
 * ```
 */
export function formatRange(range: Range, unit = ''): string {
	const suffix = unit ? ` ${unit}` : '';
	return `${range.min}–${range.max}${suffix}`;
}
