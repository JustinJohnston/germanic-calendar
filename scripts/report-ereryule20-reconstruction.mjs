import fs from 'node:fs';
const dir = 'diagnostics/ereryule20';
const r = JSON.parse(fs.readFileSync(`${dir}/results.json`, 'utf8'));
// Missing lunar input is unavailable under both region policies, not a cap sensitivity.
for (const s of [...r.summaries, ...r.centuries]) {
    const [first, last] = s.period.split('-').map(Number);
    s.regionCapChangesResult = r.rows.filter(v => v.year >= first && v.year <= last
        && (v.selected?.name ?? null) !== (v.broadSelected ?? null)).length;
}
fs.writeFileSync(`${dir}/results.json`, JSON.stringify(r, null, 2) + '\n');
const summary = JSON.parse(fs.readFileSync(`${dir}/summary.json`, 'utf8'));
fs.writeFileSync(`${dir}/summary.json`, JSON.stringify({ ...summary, summaries: r.summaries, centuries: r.centuries }, null, 2) + '\n');
const complete = r.summaries.at(-1);
const supported = r.rows.filter(v => v.valid);
const selected = r.rows.filter(v => v.selected);
const forward = r.forwardRuns.flatMap(v => v.sequence ?? []);
const out = forward.filter(v => v.windowPass === false);
const outRegion = forward.filter(v => v.solsticeRegionViolation);
const unsupported = r.rows.filter(v => v.reason?.includes('OUTSIDE_RELIABLE_RANGE'));
const lunarAmbiguous = r.rows.filter(v => !v.valid && !v.reason?.includes('OUTSIDE_RELIABLE_RANGE'));
const noWindow = r.rows.filter(v => v.status === 'NEITHER_WINDOW_VALID');
const broadTies = r.rows.filter(v => v.initiallyAmbiguous && !v.broadSelected);
const minMax = name => {
    const nights = selected.filter(v => v.selected.name === name).map(v => v.night);
    return nights.length ? `${Math.min(...nights)}–${Math.max(...nights)}` : 'none';
};
const showMoon = m => m ? `${m.localDate} (${m.instant})` : 'unavailable';
const table = (headers, records) => ['| ' + headers.join(' | ') + ' |', '| ' + headers.map(() => '---').join(' | ') + ' |',
    ...records.map(v => '| ' + v.join(' | ') + ' |')].join('\n');
const lines = ['# Ereryule-20 independent year-boundary diagnostic', '',
    'Run against the promoted −12° production boundary. Production calendar, astronomy and UI files were read only; SHA-256 hashes were unchanged. The proposed Night-20 rule exists only in the diagnostic.', '',
    '**The complete historical test cannot be validated with the current engine unchanged.** Night-boundary and Yallop calculations explicitly reject dates before 1600. All requested years were attempted, with unsupported dates retained as failures rather than replaced by another model.', '',
    '## Method and scope', '',
    ...Object.entries(r.methodology).map(([k,v]) => `- **${k}:** ${typeof v === 'object' ? JSON.stringify(v) : v}`), '',
    'Each solstice lunar position is independently reconstructed with the existing four-lunation local lookback and all three nearby lunation identifiers. No established production month/year table chooses a candidate. Nearest-opening solstice night is used, with the physical containing-instant night retained separately. No Gregorian or Julian historical calendar conversion is applied: all dates are proleptic Gregorian.', '',
    'Backward validation enumerates both possible preceding year lengths, assigns its solstice, and requires its leap status to agree with Ereryule-20/any-Afteryule. This avoids assuming the preceding year length in order to infer the preceding year length. The stricter Afteryule 1–2 region and uncapped Afteryule variant are both retained. Backward checks are recorded for every candidate; they determine selection only on initial ties.', '',
    'Forward century probes use the first uniquely selected local year in each century. They apply only the leap rule thereafter, without enforcing the Yule window or expected solstice region. They are conditional falsification probes, not independent evidence that the seed is historically correct. A lunar ambiguity ends a segment; the next uniquely selected year starts a new local segment. Every seed and break is retained. No propagation crosses a missing lunar position.', '',
    'Year Y refers to the following Germanic year, governed by December Y−1; e.g. 1900–2199 uses solstices 1899–2198. The full attempted range is 600–2200 inclusive (1,601 following years). Lunar/year naming consistency is checked locally and between consecutive independently selected years; this does not constitute an exhaustive every-night audit of all intervening lunar months.', '',
    '## Requested-period statistics', '',
    'Unresolved/unsupported years are excluded from normal/intercalary denominators. The intercalary percentage is among selected years, not among attempted years.', '',
    table(['Period','Attempted','Selected','Normal','Leap','Leap %','Ereryule','Afteryule','Blotemonth','Min position','Max position'],
        r.summaries.map(s => [s.period,s.years,s.selected,s.normal,s.intercalary,s.intercalaryPercent?.toFixed(3) ?? 'n/a',s.Ereryule,s.Afteryule,s.Blotemonth,
            s.minimumSolstice ? `${s.minimumSolstice.name} ${s.minimumSolstice.night}` : 'n/a',
            s.maximumSolstice ? `${s.maximumSolstice.name} ${s.maximumSolstice.night}` : 'n/a'])), '',
    table(['Period','Initial ties','Resolved backward','Unresolved total','Neither window-valid','Both survive','Both rejected backward','Lunar failures','Selected Yule outside'],
        r.summaries.map(s => [s.period,s.initiallyAmbiguous,s.resolvedBackward,s.remainingUnresolved,s.neitherWindowValid,s.bothRemainValid,s.bothRejectedBackward,s.lunarFailures,s.selectedYulesOutside])), '',
    '## Festival extrema by requested period', '',
    'These are earliest/latest month-and-day across years, retaining a representative full timestamp for each extreme; they are not simply the first and last chronological event in the period. Dates use the project location’s civil time zone.', '',
    table(['Period','Earliest Yule','Latest Yule','Earliest Midsummer','Latest Midsummer'],
        r.summaries.map(s => [s.period,showMoon(s.yule.earliest),showMoon(s.yule.latest),showMoon(s.midsummer.earliest),showMoon(s.midsummer.latest)])), '',
    'Extrema above apply to selected candidates, which have already passed the Yule-window filter. They cannot by themselves falsify that window. The ungated forward results below provide the separate test.', '',
    '## Ungated locally seeded propagation', '',
    table(['Period','Valid forward years','Normal','Leap','Ereryule','Afteryule','Blotemonth','Latest Yule','Outside window','Lunar breaks'],
        r.summaries.map(s => [s.period,s.forward.validYears,s.forward.normal,s.forward.intercalary,
            s.forward.months.Ereryule,s.forward.months.Afteryule,s.forward.months.Blotemonth,
            showMoon(s.forward.yule.latest),s.forward.outsideWindow,s.forward.failures])), '',
    '## Answers to the ten questions', '',
    `1. **Outside Ereryule or early Afteryule:** selected independent candidates exceed Afteryule 2 in ${complete.selectedAfteryuleBeyond2} cases. Ungated century probes have ${outRegion.length} solstice-region violations. A selection restricted to E/A cannot demonstrate that Blotemonth is impossible; inspect the ungated probes and rejected backward positions as well. Ancient periods remain unsupported.`, '',
    `2. **Latest Afteryule night:** independent selected range ${minMax('Afteryule')}; forward-probe maximum ${complete.forward.maximumAfteryuleNight || 'none'}.`, '',
    `3. **Blotemonth:** independent selected count ${complete.Blotemonth} (E/A hypothesis construction); ungated forward count ${complete.forward.months.Blotemonth}. Rejected predecessor Blotemonth assignments are evidence against those candidates, not confirmed calendar placements.`, '',
    '4. **Earliest/latest Yule:** see the timestamp table for every requested period, and per-century statistics in summary.json. Unavailable historical extrema are explicitly unmeasured.', '',
    `5. **Outside January 3–February 2:** selected count ${complete.selectedYulesOutside}, necessarily constrained by selection. Ungated forward-probe count ${out.length}; every occurrence is listed below. ${noWindow.length} independently reconstructed years have neither E nor A Yule inside the window.`, '',
    '6. **Cause of outliers:** see the occurrence tables and surrounding years in results.json. A naming-sequence mismatch or impossible predecessor is a reconstruction/intercalation inconsistency. A one-day local/UTC window difference is a civil-date effect. No ancient result can be attributed to drift or Delta-T because the engine declines to calculate the required boundaries; no alternate ephemeris or uncertainty perturbation was introduced. Crescent corrections and assigned/containing nights are retained in each valid input row; correlation alone does not establish causation.', '',
    `7. **Both initially valid:** ${complete.initiallyAmbiguous}.`, '',
    `8. **Previous-solstice tie-breaker:** ${complete.resolvedBackward}/${complete.initiallyAmbiguous} ties resolve under the early-Afteryule region; ${complete.bothRemainValid} retain both candidates and ${complete.bothRejectedBackward} reject both. Without the Afteryule 1–2 cap, ${broadTies.length} initially ambiguous cases retain both candidates. Those years are ${broadTies.map(v=>v.year).join(', ')}. The apparent complete resolution therefore depends on an assumed limit this experiment was meant to test.`, '',
    `9. **Failure cases:** ${noWindow.length} neither-window-valid; ${complete.bothRemainValid} both remain under the early cap; ${complete.bothRejectedBackward} both rejected; ${r.adjacency.length} adjacent independently selected year-length contradictions. ${unsupported.length} years are explicitly outside the supported engine range, and ${lunarAmbiguous.length} additional tested years fail unique local lunar reconstruction. ${complete.selectedEarlyRegionInconsistent} selected candidates lack a rule-consistent predecessor in the early-Afteryule region despite having a unique previous lunar position. Another ${complete.selectedBackwardUnavailable} lack a unique available preceding lunar position; these are unavailable checks, not proven contradictions.`, '',
    '10. **Stable without a modern epoch:** local reconstruction is computationally possible over supported dates, but selection must also be unique, satisfy the leap rule between years, and survive ungated propagation. The reported failures prevent claiming robustness across AD 600–2200. The current engine’s range also prevents the requested ancient falsification test.', '',
    '## All neither-window-valid cases', '',
    table(['Year','Solstice position (unnamed night)','E Yule','A Yule','E predecessor support','A predecessor support'],
        noWindow.map(v => [v.year,`${v.k} / ${v.night}`,showMoon(v.hypotheses[0].yule),showMoon(v.hypotheses[1].yule),v.hypotheses[0].backwardBroad,v.hypotheses[1].backwardBroad])), '',
    'These are failures of the proposed fixed-window selector with the current astronomical inputs, not demonstrated long-term astronomical drift. Both astronomical dates remain recorded without forcing either candidate into the window.', '',
    '## Every ungated forward Yule-window violation', '',
    table(['Year','Solstice','Yule','Leap','Independent start k','Forward start k','Diagnosis'],
        out.map(v => [v.year,`${v.name} ${v.night}`,showMoon(v.yule),v.leap,v.independentStartK ?? 'unresolved',v.startK,
            v.disagreesWithIndependent ? 'Intercalation/naming sequence disagrees with local reconstruction' : 'Conditional ungated sequence violates window; cause not uniquely established'])), '',
    '## Every ungated solstice-region violation', '',
    table(['Year','Solstice','Yule','Leap'],outRegion.map(v => [v.year,`${v.name} ${v.night}`,showMoon(v.yule),v.leap])), '',
    '## All adjacent independently selected year contradictions', '',
    table(['Following year','Previous year','Expected next start k','Selected start k'],r.adjacency.map(v => [v.year,v.previousYear,v.expectedStartK,v.actualStartK])), '',
    '**Direct cause: intercalation versus window-selection conflict.** In every one of these six cases, the preceding selected solstice is Ereryule 20 and therefore predicts 13 lunations, while the next independently selected Yule is only 12 lunations later. Continuing the 13-lunation year gives February 3 (five cases) or February 4 (1920). The window selector switches to Afteryule 1 to keep Yule in January. These astronomical instants were not changed by the diagnostic. Both solstice months in each pair have no recorded crescent or synchronization correction; this is not evidence of an applied local crescent correction causing the conflict. Delta-T sensitivity was not tested. No inference of genuine ancient astronomical drift is justified.', '',
    'The 1900–1901 example is sufficient to show the problem: 1900 selects Yule January 15 and Ereryule 20, hence intercalary. Thirteen lunations lead to February 3, 1901. The independently window-selected Yule is January 4 local time (January 5 UTC), only twelve lunations after the 1900 Yule. Consulting the predecessor only when both candidates pass the window misses this contradiction because only the January candidate passes in 1901.', '',
    '## Surrounding years for every year-length contradiction', '',
    ...r.adjacency.flatMap(a => [`### ${a.year}`, '', table(['Year','Solstice','Start k','Leap','Selected Yule','E-hypothesis Yule'],
        r.rows.filter(v=>Math.abs(v.year-a.year)<=2).map(v=>[v.year,v.selected ? `${v.selected.name} ${v.night}` : v.status,
            v.selected?.startK ?? 'n/a',v.selected?.leap ?? 'n/a',showMoon(v.selected?.yule),showMoon(v.hypotheses?.[0]?.yule)])), '']),
    '## Additional local lunar failures', '',
    table(['Year','Reason','Candidates'],lunarAmbiguous.map(v => [v.year,v.reason ?? 'Non-unique local lunar reconstruction',JSON.stringify(v.matches ?? []).replaceAll('|','/') ])), '',
    '## Interpretation and limits', '',
    `The fixed-window rule is not established as a robust general reconstruction method. ${supported.length} of ${r.rows.length} attempted years have a unique local lunar position, and ${selected.length} have a uniquely selected named solution. The window and early-Afteryule cap are validation assumptions; using them as selection criteria cannot establish their universal truth. Century probes and adjacent-year checks are necessary independent consistency checks, and their anomalies are retained.`, '',
    'A historical claim for AD 700, 1000, 1200 or 1500 would require extending and independently validating the existing engine’s historical boundary/visibility support. This diagnostic did not remove its reliability checks, substitute a different astronomy library, or modify production policy.', '',
    '## Artifacts and reproduction', '',
    '- results.json: every attempted year, both hypotheses, predecessor alternatives, lunar diagnostics, century forward sequences, all anomaly neighborhoods (±2 years), and unchanged production hashes.',
    '- years.csv: one row for every attempted year; missing astronomical naming inputs remain blank.',
    '- summary.json: requested-period and per-century summary statistics.',
    '- Run `node scripts/diagnose-ereryule20-reconstruction.mjs`, then `node scripts/report-ereryule20-reconstruction.mjs`.', ''];
fs.writeFileSync(`${dir}/Report.md`, lines.join('\n'));
const headers = ['year','solsticeYear','solsticeUTC','k','night','containingInstantNight','deltaTSeconds','status','E_YuleUTC','E_YuleLocal','E_pass',
    'A_YuleUTC','A_YuleLocal','A_pass','backwardRequired','E_backwardEarly','A_backwardEarly','E_backwardBroad','A_backwardBroad',
    'selectedMonth','selectedNight','leap','YuleUTC','YuleLocal','MidsummerUTC','MidsummerLocal','reason'];
const quote = v => `"${String(v ?? '').replaceAll('"','""')}"`;
const csv = [headers.map(quote).join(',')];
for (const v of r.rows) {
    const e = v.hypotheses?.[0], a = v.hypotheses?.[1], s = v.selected;
    csv.push([v.year,v.solsticeYear,v.instant,v.k,v.night,v.containingInstantNight,v.deltaTSeconds,v.status,
        e?.yule.instant,e?.yule.localDate,e?.windowPass,a?.yule.instant,a?.yule.localDate,a?.windowPass,
        v.backwardRequired,e?.backwardEarly,a?.backwardEarly,e?.backwardBroad,a?.backwardBroad,
        s?.name,s?.night,s?.leap,s?.yule.instant,s?.yule.localDate,s?.midsummer.instant,s?.midsummer.localDate,v.reason].map(quote).join(','));
}
fs.writeFileSync(`${dir}/years.csv`, csv.join('\n') + '\n');
console.log(JSON.stringify({ report: `${dir}/Report.md`, supported: supported.length, selected: selected.length,
    unsupported: unsupported.length, additionalLunarFailures: lunarAmbiguous.length, outliers: out.length }));
