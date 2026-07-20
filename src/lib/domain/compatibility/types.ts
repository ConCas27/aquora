/**
 * Types describing the outcome of a compatibility evaluation between species.
 *
 * @remarks
 * The rules that produce these live in `./engine.ts`.
 *
 * @packageDocumentation
 */

/** Verdict for a pair or an overall report, from best to worst. */
export type CompatibilityLevel = 'compatible' | 'caution' | 'incompatible';

/**
 * Machine-readable justification for a verdict. `code` is a stable, non-localized
 * identifier the UI maps to a translated, human-friendly message.
 */
export interface CompatibilityReason {
	code: string;
	level: CompatibilityLevel;
}

/** Verdict for a single unordered pair of species. */
export interface PairCompatibility {
	/** `id` of the first species. */
	a: string;
	/** `id` of the second species. */
	b: string;
	level: CompatibilityLevel;
	reasons: CompatibilityReason[];
}

/** Aggregate verdict for a whole selection of species. */
export interface CompatibilityReport {
	/** The worst level found across all pairs. */
	level: CompatibilityLevel;
	pairs: PairCompatibility[];
}
