import type { Range } from '$lib/domain/species/types';

/** Format an inclusive range as "min–max unit", e.g. `formatRange({min:22,max:26}, '°C')`. */
export function formatRange(range: Range, unit = ''): string {
	const suffix = unit ? ` ${unit}` : '';
	return `${range.min}–${range.max}${suffix}`;
}
