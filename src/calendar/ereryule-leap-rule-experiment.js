// Isolated policy experiment. Production Calendar never imports this module.
export const NORMAL_NAMES = ['Afteryule', 'Cakemonth', 'Hrethemonth', 'Eastermonth', 'Threemilkmonth',
    'Ererlitha', 'Afterlitha', 'Weedmonth', 'Holymonth', 'Winterfull', 'Blotemonth', 'Ereryule'];
export function namesForYear(leap) {
    const names = [...NORMAL_NAMES];
    if (leap) names.splice(6, 0, 'Threelitha');
    return names;
}
export function ereryuleLeapRule(month, night) {
    return month === 'Ereryule' && night >= 16;
}

/** Solve calibrated naming in both directions. Events are accepted experimental
 * {k,night} placements, indexed by following Gregorian year. Year means the
 * named Afteryule-through-Ereryule cycle; it does not assume production anchors.
 * All branches are retained in a memoized DAG. Names at a solstice are looked
 * up in the actual adjacent assigned year cycles, never inferred from phase.
 */
export function solveEreryuleExperiment(events, { firstYear = 2003, calibrationYear = 2034,
    finalYear = 2035, calibrationEreryuleK = 420 } = {}) {
    function assigned(event, cycles) {
        for (const c of cycles) {
            const names = namesForYear(c.leap);
            if (event.k >= c.startK && event.k < c.startK + names.length)
                return { month: names[event.k - c.startK], night: event.night, ownerYear: c.year };
        }
        return null;
    }
    const root = { year: calibrationYear, startK: calibrationEreryuleK + 1,
        leap: ereryuleLeapRule('Blotemonth', events[calibrationYear].night) };
    const nodes = new Map();
    const key = c => `${c.year}:${c.startK}:${Number(c.leap)}`;
    function backward(current) {
        const id = key(current);
        if (nodes.has(id)) return nodes.get(id);
        const node = { id, ...current, predecessors: [], rejected: [], count: '0' };
        nodes.set(id, node);
        // Include2002 as a left guard cycle so2003's preceding solstice is named.
        if (current.year < firstYear) { node.count = '1'; return node; }
        for (const leap of [false, true]) {
            const prev = { year: current.year - 1, startK: current.startK - (leap ? 13 : 12), leap };
            const placement = assigned(events[current.year], [prev, current]);
            if (!placement || ereryuleLeapRule(placement.month, placement.night) !== current.leap) {
                node.rejected.push({ ...prev, placement, reason: placement ? 'RULE_CONTRADICTION' : 'SOLSTICE_OUTSIDE_ADJACENT_CYCLES' });
                continue;
            }
            const child = backward(prev);
            if (BigInt(child.count)) node.predecessors.push({ id: child.id, placement });
        }
        node.count = node.predecessors.reduce((sum, edge) => sum + BigInt(nodes.get(edge.id).count), 0n).toString();
        return node;
    }
    const start = backward(root);
    // Forward requires testing a candidate type if an event lies in that cycle.
    const forward = [];
    function extend(cycles) {
        const current = cycles.at(-1);
        if (current.year >= finalYear) { forward.push(cycles); return; }
        const y = current.year + 1, startK = current.startK + namesForYear(current.leap).length;
        for (const leap of [false, true]) {
            const next = { year: y, startK, leap };
            const p = assigned(events[y], [current, next]);
            if (p && ereryuleLeapRule(p.month, p.night) === leap) extend([...cycles, next]);
        }
    }
    extend([root]);
    const total = BigInt(start.count) * BigInt(forward.length);
    const solutions = [];
    if (total <= 10000n) {
        function materialize(node, later) {
            if (node.year < firstYear) {
                const back = [node, ...later].map(({ year, startK, leap }) => ({ year, startK, leap }));
                for (const f of forward) {
                    const cycles = [...back, ...f.slice(1)];
                    const results = cycles.filter(c => c.year >= firstYear).map(c => ({ ...c,
                        endK: c.startK + namesForYear(c.leap).length, placement: assigned(events[c.year], cycles) }));
                    solutions.push({ cycles, results });
                }
                return;
            }
            for (const edge of node.predecessors) materialize(nodes.get(edge.id), [node, ...later]);
        }
        materialize(start, []);
    }
    return { root: start.id, solutionCount: total.toString(), backwardSolutionCount: start.count,
        forwardSolutions: forward, nodes: [...nodes.values()], solutions,
        leftGuard: '2002 type is an unconstrained boundary variable; its preceding solstice is outside requested scope.' };
}
