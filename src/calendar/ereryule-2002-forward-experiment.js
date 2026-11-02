// Standalone forward-only naming experiment; never imported by production.
import { namesForYear } from './ereryule-leap-rule-experiment.js';

export function propagateEreryule2002Forward(seedK, events, { firstIntercalaryNight = 16, leapRule = null,
    firstYear = 2003, finalYear = 2035 } = {}) {
    if (!Number.isInteger(firstIntercalaryNight) || firstIntercalaryNight < 1 || firstIntercalaryNight > 30)
        throw new RangeError('First intercalary night must be an integer from1 through30');
    const names = new Map([[seedK, { name: 'Ereryule', ownerYear: firstYear - 1 }]]);
    let startK = seedK + 1;
    const results = [];
    for (let year = firstYear; year <= finalYear; year++) {
        const event = events[year];
        let assigned = names.get(event.k);
        // The first six months precede the insertion point and do not depend
        // on this year's type. This handles a solstice after its year opening.
        if (!assigned && event.k >= startK && event.k < startK + 6)
            assigned = { name: namesForYear(false)[event.k - startK], ownerYear: year };
        if (!assigned) throw new Error(`Solstice ${year - 1} has no established forward name at k=${event.k}`);
        const leap = leapRule ? leapRule(assigned.name, event.night)
            : assigned.name === 'Ereryule' && event.night >= firstIntercalaryNight;
        const sequence = namesForYear(leap);
        sequence.forEach((name, i) => names.set(startK + i, { name, ownerYear: year }));
        results.push({ year, solsticeMonth: assigned.name, solsticeNight: event.night, ownerYear: assigned.ownerYear,
            leap, startK, endK: startK + sequence.length });
        startK += sequence.length;
    }
    return { results, namedMonths: [...names].map(([k, value]) => ({ k, ...value })) };
}
