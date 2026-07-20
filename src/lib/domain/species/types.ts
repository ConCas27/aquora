/**
 * Core domain model for an aquatic species.
 *
 * @remarks
 * This is the single source of truth for what the app knows about a fish,
 * plant or invertebrate. It is intentionally UI- and transport-agnostic: the
 * same shape is produced today by the local seed data (`$lib/data`) and will
 * be produced tomorrow by the remote API. Keep presentation concerns (labels,
 * formatting, translations) out of this file.
 *
 * @packageDocumentation
 */

/** Salinity the species requires. The app focuses on freshwater. */
export type WaterType = 'freshwater' | 'brackish';

/** Broad category, used for filtering and compatibility rules. */
export type SpeciesKind = 'fish' | 'plant' | 'invertebrate' | 'other';

/** Behavioural disposition toward tank mates. */
export type Temperament = 'peaceful' | 'semi-aggressive' | 'aggressive';

/** An inclusive numeric range, e.g. a tolerated temperature band. */
export interface Range {
	min: number;
	max: number;
}

/** Water chemistry a species tolerates. */
export interface WaterParameters {
	/** Temperature band in degrees Celsius. */
	temperatureC: Range;
	/** Acidity band (pH scale). */
	ph: Range;
	/** General hardness in degrees (dGH). Optional while data is incomplete. */
	hardnessDGH?: Range;
}

export interface Species {
	/** Stable unique identifier; also used as the URL slug. */
	id: string;
	kind: SpeciesKind;
	/**
	 * English common name. Acts as a fallback label; per-locale common names
	 * can be layered on later without changing this contract.
	 */
	commonName: string;
	/** Latin binomial, e.g. "Poecilia reticulata". */
	scientificName: string;
	waterType: WaterType;
	temperament: Temperament;
	water: WaterParameters;
	/** Recommended minimum tank size in liters. */
	minTankSizeL?: number;
	/** Typical adult length in centimeters. */
	adultSizeCm?: number;
	/** Minimum number of individuals for schooling species. */
	minGroupSize?: number;
}
