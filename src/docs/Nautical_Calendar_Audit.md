# Observational calendar implementation audit

Proposed -12-degree review candidate; established production context is unchanged pending acceptance. Astronomy is unchanged. Nearest-opening ownership is used for events; ordinary dates still use the night interval containing the date. Earlier openings win exact ties.

## Results

```json
{
  "months": 3714,
  "lengths": {
    "29": 1742,
    "30": 1972
  },
  "fullMoonNights": {
    "14": 1625,
    "15": 2089
  },
  "corrections": {
    "VISIBLE_CRESCENT_CORRECTION": 117
  },
  "failures": 0,
  "years": 300,
  "leap": 111,
  "normal": 189,
  "winterMonths": {
    "Ereryule": 292,
    "Blotemonth": 8
  },
  "changedYears": 13,
  "reconciliationFailures": 0
}
```

Detailed event instants, both neighboring boundaries, assigned openings, changed years, festivals, and independent reconstruction candidates are in data/nautical-calendar-audit.json.

A shifted opening cannot silently overwrite a preceding established end: adjacent-month reconstruction is required. Multiple locally valid paths are reported as ambiguous; no path is selected to force agreement with continuous traversal.

## Independent reconstruction

- k=-1230: unique; agrees with continuous traversal: true.
- k=-422: unique; agrees with continuous traversal: true.
- k=309: unique; agrees with continuous traversal: true.
- k=419: unique; agrees with continuous traversal: true.
- k=1347: unique; agrees with continuous traversal: true.
- k=2460: unique; agrees with continuous traversal: true.

Run: node scripts/audit-observational-calendar.mjs. These are internal engine results, not an independent ephemeris validation.
