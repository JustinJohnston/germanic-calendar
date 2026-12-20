import { describe, it, expect } from 'vitest';
import { Astronomy as A } from './Astronomy.js';

const evening = (day, lat = 15.6, lon = 35.6) => A.yallopVisibility(new Date(`${day}T12:00:00Z`), lat, lon);

describe('Yallop mathematical definitions', () => {
    it.each([
        [0.216, 'B', 'A'], [-0.014, 'C', 'B'], [-0.160, 'D', 'C'],
        [-0.232, 'E', 'D'], [-0.293, 'F', 'E']
    ])('assigns exact threshold %s to its lower category', (q, at, above) => {
        expect(A.classifyYallop(q).category).toBe(at);
        expect(A.classifyYallop(q + 1e-12).category).toBe(above);
        expect(A.classifyYallop(q - 1e-12).category).toBe(at);
    });

    it('uses arcminutes for width and divides the ARCV residual by ten', () => {
        const r = A.calculateYallopCriterion(10, 60, 0, 1);
        expect(r.semidiameterArcMin).toBeCloseTo(16.347, 10);
        expect(r.crescentWidthArcMin).toBeCloseTo(8.1735, 10);
        const w = 8.1735;
        const expected = 11.8371 - 6.3226 * w + 0.7319 * w ** 2 - 0.1018 * w ** 3;
        expect(r.expectedArcvDeg).toBeCloseTo(expected, 10);
        expect(r.q).toBeCloseTo((10 - expected) / 10, 10);
        expect(A.calculateYallopCriterion(10, 0, 0, 1).crescentWidthArcMin).toBe(0);
        expect(A.classifyYallop(NaN).category).toBeNull();
    });

    it('normalizes angles and preserves RA quadrants across zero', () => {
        expect(A.normalizeAngle(-1)).toBe(359);
        expect(A.normalizeAngle(720)).toBe(0);
        const before = A.eclipticToEquatorial(359.999, 0, 23.4393);
        const after = A.eclipticToEquatorial(0.001, 0, 23.4393);
        expect(before.rightAscension).toBeGreaterThan(359.99);
        expect(after.rightAscension).toBeLessThan(0.01);
        expect(A.eclipticToEquatorial(180, 0, 23.4393).rightAscension).toBeCloseTo(180);
    });

    it('applies near-horizon lunar parallax and the 4/9 best-time formula', () => {
        const r = evening('1984-11-23');
        expect(r.moonGeocentricAltitudeDeg - r.moonAltitudeDeg).toBeCloseTo(r.lunarHorizontalParallaxDeg, 2);
        expect(+r.bestTime).toBeCloseTo(+r.sunset + (r.moonset - r.sunset) * 4 / 9, -1);
        expect(r.arcvDeg).toBe(r.moonGeocentricAltitudeDeg - r.sunGeocentricAltitudeDeg);
        expect(r).not.toHaveProperty('visible');
    });
});

describe('published Yallop Table 4 evening cases', () => {
    it.each([
        ['1978-01-09', 38.9, -76.9, 0.211, 'B'], // No. 131
        ['1989-05-05', 42.7, -84.8, -0.133, 'C'], // No. 239
        ['1990-02-25', 35.6, -83.5, -0.222, 'D'], // No. 278
        ['1984-09-25', 15.6, 35.6, -0.248, 'E'] // No. 271
    ])('%s reproduces a marginal category', (day, lat, lon, q, category) => {
        const r = evening(day, lat, lon);
        expect(r.valid).toBe(true);
        expect(Math.abs(r.q - q)).toBeLessThan(0.003);
        expect(r.category).toBe(category);
    });
    // NAO TN69 Table 4: original observation numbers 274, 270, 266, 275.
    // Input coordinates are printed to 0.1 degree. Angular columns are rounded
    // to 0.1 degree, widths to .01/.1 arcmin and q to .001 in the source.
    // Tolerances allow the low-precision solar model and standard horizon model;
    // see src/docs/Yallop.md for measured residuals, not fitted corrections.
    it.each([
        ['1984-10-26', 29.7, 24.7, 16.7, 106.5, 2.409, 'A'],
        ['1984-08-28', 27.1, 23.5, 13.5, 96.0, 2.143, 'A'],
        ['1984-06-01', 25.0, 24.7, 3.6, 111.5, 2.100, 'A'],
        ['1984-11-23', 9.2, 7.6, 5.2, 30.4, -0.296, 'F']
    ])('%s reproduces published geometry and q', (day, arcl, arcv, daz, lag, q, category) => {
        const r = evening(day);
        expect(r.valid).toBe(true);
        expect(Math.abs(r.arclDeg - arcl)).toBeLessThan(0.06);
        expect(Math.abs(r.arcvDeg - arcv)).toBeLessThan(0.06);
        expect(Math.abs(r.dazDeg - daz)).toBeLessThan(0.06);
        expect(Math.abs(r.lagMinutes - lag)).toBeLessThan(0.15);
        expect(Math.abs(r.q - q)).toBeLessThan(0.003);
        expect(r.category).toBe(category);
    });
});

describe('evening and candidate evaluation', () => {
    it('returns poor circumstances near conjunction then improving waxing crescents', () => {
        const conjunction = A.julianDayToDate(A.calculateNewMoonJulianDay(300));
        const candidates = A.findWaxingCrescentCandidates(conjunction, 51.5, 0, { evenings: 4 });
        expect(candidates).toHaveLength(4);
        for (let i = 1; i < candidates.length; i++) expect(+candidates[i].date).toBeGreaterThan(+candidates[i - 1].date);
        const a = evening('2024-04-08', 51.5, 0);
        expect(a.valid).toBe(false);
        const b = evening('2024-04-09', 51.5, 0);
        const c = evening('2024-04-10', 51.5, 0);
        expect(c.q).toBeGreaterThan(b.q);
        expect(c.category).toBe('A');
    });

    it('is continuous across the Greenwich longitude boundary', () => {
        const west = evening('2024-04-10', 51.5, -0.000001);
        const east = evening('2024-04-10', 51.5, 0.000001);
        expect(Math.abs(west.q - east.q)).toBeLessThan(1e-6);
        expect(Math.abs(west.sunset - east.sunset)).toBeLessThan(100);
    });

    it.each([
        ['2024-06-21', 69.65, 18.96, 'NO_SUNSET'],
        ['2024-12-21', 69.65, 18.96, 'NO_SUNSET'],
        ['2024-04-11', 69.65, 18.96, 'NO_MOONSET'],
        ['2024-04-08', 51.5, 0, 'MOONSET_BEFORE_SUNSET'],
        ['1500-04-08', 51.5, 0, 'OUTSIDE_RELIABLE_RANGE']
    ])('reports %s at %s,%s explicitly', (day, lat, lon, reason) => {
        const r = evening(day, lat, lon);
        expect(r).toMatchObject({ valid: false, category: null, q: null, reason });
    });

    it('rejects invalid dates and coordinates', () => {
        expect(A.yallopVisibility(new Date(NaN), 0, 0).reason).toBe('INVALID_DATE');
        expect(A.yallopVisibility('2024-01-01', 0, 0).reason).toBe('INVALID_DATE');
        for (const [lat, lon] of [[91, 0], [0, 181], [NaN, 0], [0, Infinity], ['0', 0]]) {
            expect(A.yallopVisibility(new Date(), lat, lon).reason).toBe('INVALID_COORDINATES');
        }
        expect(() => A.findWaxingCrescentCandidates(new Date(), 0, 0, { evenings: 0 })).toThrow(RangeError);
    });
});

describe("Moon phase calculations", () => {

    const location = {
        latitude: 34.2257,
        longitude: -117.1890,
        timeZone: "America/Los_Angeles"
    };

    it("matches the lunar data returned by observe()", () => {

        const dates = [
            new Date("2026-12-11T01:38:06Z"),
            new Date("2026-12-17T02:00:00Z"),
            new Date("2026-12-24T02:00:00Z"),
            new Date("2026-12-31T02:00:00Z")
        ];

        for (const date of dates) {

            const phase = A.getMoonPhase(date);

            const sky = A.observe(date, location);

            expect(phase.illumination).toBeCloseTo(
                sky.moon.illumination,
                10
            );

            expect(phase.movement).toBe(
                sky.moon.movement
            );

            expect(phase.illumination).toBeGreaterThanOrEqual(0);

            expect(phase.illumination).toBeLessThanOrEqual(1);

        }

    });

});