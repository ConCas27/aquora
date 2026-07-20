import { describe, it, expect } from 'vitest';
import type { Species } from '../species/types';
import { checkCompatibility, checkPair } from './engine';

/** Build a species with sensible defaults, overriding only what a test cares about. */
function makeSpecies(overrides: Partial<Species> = {}): Species {
	return {
		id: 'test',
		kind: 'fish',
		commonName: 'Test Fish',
		scientificName: 'Testus fishus',
		waterType: 'freshwater',
		temperament: 'peaceful',
		water: {
			temperatureC: { min: 22, max: 26 },
			ph: { min: 6.5, max: 7.5 }
		},
		...overrides
	};
}

describe('checkPair', () => {
	it('rates two similar peaceful freshwater fish as compatible', () => {
		const result = checkPair(makeSpecies({ id: 'a' }), makeSpecies({ id: 'b' }));
		expect(result.level).toBe('compatible');
		expect(result.reasons).toHaveLength(0);
	});

	it('rates differing water types as incompatible', () => {
		const result = checkPair(
			makeSpecies({ id: 'a', waterType: 'freshwater' }),
			makeSpecies({ id: 'b', waterType: 'brackish' })
		);
		expect(result.level).toBe('incompatible');
		expect(result.reasons.map((r) => r.code)).toContain('water-type-mismatch');
	});

	it('rates non-overlapping temperature bands as incompatible', () => {
		const result = checkPair(
			makeSpecies({
				id: 'a',
				water: { temperatureC: { min: 18, max: 20 }, ph: { min: 6.5, max: 7.5 } }
			}),
			makeSpecies({
				id: 'b',
				water: { temperatureC: { min: 26, max: 30 }, ph: { min: 6.5, max: 7.5 } }
			})
		);
		expect(result.level).toBe('incompatible');
	});

	it('flags a temperament clash as caution', () => {
		const result = checkPair(
			makeSpecies({ id: 'a', temperament: 'peaceful' }),
			makeSpecies({ id: 'b', temperament: 'aggressive' })
		);
		expect(result.level).toBe('caution');
		expect(result.reasons.map((r) => r.code)).toContain('temperament-clash');
	});

	it('is symmetric in its arguments', () => {
		const a = makeSpecies({ id: 'a', temperament: 'peaceful' });
		const b = makeSpecies({ id: 'b', temperament: 'aggressive' });
		expect(checkPair(a, b).level).toBe(checkPair(b, a).level);
	});
});

describe('checkCompatibility', () => {
	it('treats a selection of fewer than two species as compatible', () => {
		expect(checkCompatibility([]).level).toBe('compatible');
		expect(checkCompatibility([makeSpecies()]).level).toBe('compatible');
	});

	it('reports the worst pair verdict for the whole selection', () => {
		const report = checkCompatibility([
			makeSpecies({ id: 'a', temperament: 'peaceful' }),
			makeSpecies({ id: 'b', temperament: 'peaceful' }),
			makeSpecies({ id: 'c', waterType: 'brackish' })
		]);
		expect(report.level).toBe('incompatible');
		expect(report.pairs).toHaveLength(3);
	});
});
