import type { Range, Species } from '../species/types';
import type {
	CompatibilityLevel,
	CompatibilityReason,
	CompatibilityReport,
	PairCompatibility
} from './types';

/**
 * Compatibility engine (v1).
 *
 * A deliberately simple, transparent rule set that evaluates whether species
 * can share a tank. It is a heuristic, not aquarium gospel — every rule emits a
 * stable `code` so the UI can explain *why* a verdict was reached and so the
 * rules can be tuned or expanded over time.
 *
 * Design notes:
 *   - Pure functions, no I/O, no framework imports → trivially unit-testable.
 *   - Rules are pairwise; the overall report is the worst pair verdict.
 *   - Order of `a`/`b` never changes a verdict (rules are symmetric).
 */

const LEVEL_SEVERITY: Record<CompatibilityLevel, number> = {
	compatible: 0,
	caution: 1,
	incompatible: 2
};

/** Return the worse (more severe) of two levels. */
function worst(a: CompatibilityLevel, b: CompatibilityLevel): CompatibilityLevel {
	return LEVEL_SEVERITY[a] >= LEVEL_SEVERITY[b] ? a : b;
}

/** Do two inclusive ranges overlap at all? */
function rangesOverlap(a: Range, b: Range): boolean {
	return a.min <= b.max && b.min <= a.max;
}

/** A single pairwise rule: inspect two species, optionally flag a concern. */
type Rule = (a: Species, b: Species) => CompatibilityReason | null;

const rules: Rule[] = [
	// Different salinity requirements cannot be reconciled in one tank.
	(a, b) =>
		a.waterType !== b.waterType ? { code: 'water-type-mismatch', level: 'incompatible' } : null,

	// No shared temperature band means one species is always stressed.
	(a, b) =>
		!rangesOverlap(a.water.temperatureC, b.water.temperatureC)
			? { code: 'temperature-mismatch', level: 'incompatible' }
			: null,

	// pH is more forgiving than temperature; flag but do not forbid.
	(a, b) =>
		!rangesOverlap(a.water.ph, b.water.ph) ? { code: 'ph-mismatch', level: 'caution' } : null,

	// Aggressive fish paired with peaceful ones tend to bully or predate.
	(a, b) => {
		const hasAggressive = a.temperament === 'aggressive' || b.temperament === 'aggressive';
		const hasPeaceful = a.temperament === 'peaceful' || b.temperament === 'peaceful';
		return hasAggressive && hasPeaceful ? { code: 'temperament-clash', level: 'caution' } : null;
	}
];

/** Evaluate a single unordered pair of species. */
export function checkPair(a: Species, b: Species): PairCompatibility {
	const reasons: CompatibilityReason[] = [];
	for (const rule of rules) {
		const reason = rule(a, b);
		if (reason) reasons.push(reason);
	}

	const level = reasons.reduce<CompatibilityLevel>(
		(acc, reason) => worst(acc, reason.level),
		'compatible'
	);

	return { a: a.id, b: b.id, level, reasons };
}

/**
 * Evaluate every unordered pair in a selection and roll the results up into a
 * single report. A selection of fewer than two species is trivially compatible.
 */
export function checkCompatibility(species: Species[]): CompatibilityReport {
	const pairs: PairCompatibility[] = [];
	for (let i = 0; i < species.length; i++) {
		for (let j = i + 1; j < species.length; j++) {
			pairs.push(checkPair(species[i], species[j]));
		}
	}

	const level = pairs.reduce<CompatibilityLevel>(
		(acc, pair) => worst(acc, pair.level),
		'compatible'
	);

	return { level, pairs };
}
