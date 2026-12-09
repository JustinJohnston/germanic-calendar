import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import MoonCard from "../components/MoonCard.jsx";
import GermanicCalendarUI from "./GermanicCalendarUI.js";

describe("Moon Phase Naming", () => {
    it.each([
        [0, 'Darkmoon, Nithmoon', 'Darkmoon, Nithmoon'],
        [0.0199, 'Darkmoon, Nithmoon', 'Darkmoon, Nithmoon'],
        [0.02, 'Young moon, Newkindling', 'Old moon'],
        [0.0201, 'Young moon, Newkindling', 'Old moon'],
        [0.1299, 'Young moon, Newkindling', 'Old moon'],
        [0.13, 'Waxing moon', 'Waning moon'],
        [0.1301, 'Waxing moon', 'Waning moon'],
        [0.4499, 'Waxing moon', 'Waning moon'],
        [0.45, 'Halfmoon', 'Halfmoon'],
        [0.4501, 'Halfmoon', 'Halfmoon'],
        [0.5499, 'Halfmoon', 'Halfmoon'],
        [0.55, 'Waxing moon', 'Waning moon'],
        [0.5501, 'Waxing moon', 'Waning moon'],
        [0.9799, 'Waxing moon', 'Waning moon'],
        [0.98, 'Fullmoon, Newlight', 'Fullmoon, Newlight'],
        [0.9801, 'Fullmoon, Newlight', 'Fullmoon, Newlight'],
        [1, 'Fullmoon, Newlight', 'Fullmoon, Newlight'],
    ])('labels illumination %s as %s when waxing and %s when waning', (illumination, waxing, waning) => {
        expect(GermanicCalendarUI.formatCulturalMoonPhase(illumination, 'waxing'), 'waxing').toBe(waxing);
        expect(GermanicCalendarUI.formatCulturalMoonPhase(illumination, 'waning'), 'waning').toBe(waning);
    });

    it.each([undefined, null, NaN, Infinity, -0.0001, 1.0001, '0.08'])(
        'reports an unavailable phase for invalid illumination %o',
        (illumination) => {
            expect(GermanicCalendarUI.formatCulturalMoonPhase(illumination, 'waxing'))
                .toBe('Moon phase unavailable');
        }
    );

    it.each([undefined, 'unknown'])('reports an unavailable phase for movement %o when needed', (movement) => {
        expect(GermanicCalendarUI.formatCulturalMoonPhase(0.08, movement)).toBe('Moon phase unavailable');
    });

    it.each([
        [0.01, 'Darkmoon, Nithmoon'],
        [0.50, 'Halfmoon'],
        [0.99, 'Fullmoon, Newlight'],
    ])('labels illumination %s as %s when movement is unavailable', (illumination, expected) => {
        expect(GermanicCalendarUI.formatCulturalMoonPhase(illumination, undefined)).toBe(expected);
    });
});

describe("Moon Card display", () => {
    function getMoonDisplay(moon, namingDiagnostic = null) {
        const date = new Date('2026-01-15T20:00:00Z');
        const calendar = {
            reckon: () => ({
                date,
                valid: true,
                namingDiagnostic,
                moon,
                germanicWeekday: { name: 'Thursday' },
                germanicNightStart: { name: 'Nautical Twilight', date },
                germanicNightNumber: 1,
                germanicMonth: { name: 'Afteryule' },
                germanicYear: 2026,
                moonName: { name: 'Yulemoon' },
            }),
        };

        return GermanicCalendarUI.getDisplay(date, { timeZone: 'UTC' }, calendar);
    }

    it.each([
        [0.0199, 'Darkmoon, Nithmoon'],
        [0.02, 'Young moon, Newkindling'],
    ])('renders %s illumination as %s even when the displayed percentage rounds to 2%%', (illumination, phase) => {
        const display = getMoonDisplay({ illumination, movement: 'waxing' });

        expect(display).toMatchObject({
            moon: 'Yulemoon',
            moonPhase: phase,
            illumination: '2% illuminated',
            moonIllumination: illumination,
            moonMovement: 'waxing',
        });

        const markup = renderToStaticMarkup(createElement(MoonCard, { display }));
        expect(markup).toContain('>Yulemoon<');
        expect(markup).toContain(`>${phase}<`);
        expect(markup).toContain('>2% illuminated<');
    });

    it('renders the phase when the lunation name is unavailable and preserves the naming diagnostic', () => {
        const diagnostic = 'TEST_NAMING_FAILURE';
        const display = getMoonDisplay({ illumination: 0.08, movement: 'waning' }, diagnostic);

        expect(display).toMatchObject({
            moon: 'Moon name undetermined',
            moonPhase: 'Old moon',
            illumination: '8% illuminated',
            diagnostic,
        });

        const markup = renderToStaticMarkup(createElement(MoonCard, { display }));
        expect(markup).toContain('>Moon name undetermined<');
        expect(markup).toContain('>Old moon<');
        expect(markup).toContain('>8% illuminated<');
    });

    it('renders the unavailable phase message when movement is missing', () => {
        const display = getMoonDisplay({ illumination: 0.08 });

        expect(display.moonPhase).toBe('Moon phase unavailable');

        const markup = renderToStaticMarkup(createElement(MoonCard, { display }));
        expect(markup).toContain('>Moon phase unavailable<');
        expect(markup).toContain('>8% illuminated<');
    });
});
