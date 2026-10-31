# Yallop astronomy engine

`Astronomy.yallopVisibility(date, latitude, longitude)` evaluates one evening.
Latitude and east-positive longitude are degrees, longitude in [-180, 180].
The Date identifies the **local mean solar date**, computed by shifting UTC by
longitude/15 hours. It does not identify a civil time-zone date. For example,
use local solar noon expressed in UTC to select an evening unambiguously.
Results contain Date objects in UTC and unrounded angular quantities.

`findWaxingCrescentCandidates(conjunction, latitude, longitude, { evenings: 5 })`
takes a conjunction Date, for example from `julianDayToDate(calculateNewMoonJulianDay(k))`.
It returns successive evaluations, retaining invalid evenings and skipping a
sunset before conjunction. It neither searches for an accepted category nor
decides a month boundary. The caller must supply an actual conjunction.

## Source and definitions

B. D. Yallop, *A Method for Predicting the First Sighting of the New Crescent
Moon*, NAO Technical Note 69 (1997, revised 1998), sections 2–6 and Table 4:
https://astronomycenter.net/pdf/yallop_1997.pdf

The implementation follows equations 3.8–3.10, 4.1 and 6.1:

- Best time = sunset + 4/9 (moonset − sunset).
- ARCV = geocentric Moon altitude − geocentric Sun altitude, without refraction.
- ARCL = geocentric angular separation of the centers.
- DAZ = Sun azimuth − Moon azimuth, signed into [-180, 180).
- SD = 0.27245 times horizontal parallax; SD' = SD (1 + sin(h) sin(parallax)).
- W' = SD' (1 − cos(ARCL)), **in arcminutes**.
- Expected ARCV = 11.8371 − 6.3226 W' + 0.7319 W'² − 0.1018 W'³, in degrees.
- q = (ARCV − expected ARCV)/10.

The strict lower thresholds are 0.216, −0.014, −0.160, −0.232, −0.293
for A–E; equality belongs to the following category. F includes −0.293.
Topocentric altitudes are diagnostics and must not replace geocentric ARCV.
Likewise W' uses geocentric ARCL, as equation 3.10 specifies, rather than
topocentric separation. These distinctions matter when comparing other code.
Illumination and age do not participate in q or classification.

## Prerequisite audit and implementation decisions

The existing engine was inspected before implementation:

| Quantity | Existing implementation and decision |
| --- | --- |
| Julian Date / UTC | Proleptic Gregorian Date conversion, inverse based on Unix epoch; adequate, retained. |
| Delta T / TT | Existing Espenak–Meeus piecewise polynomials retained. New position evaluation explicitly uses JD(TT); rotation uses JD(UT), approximating UTC as UT1. Legacy observation/sunset callers use UTC centuries. |
| Solar longitude/distance | Meeus chapter 25 low-precision elliptical solar model, apparent longitude with short nutation/aberration model, variable distance in km; retained. Not a modern numerical ephemeris. |
| Lunar longitude/latitude/distance | Meeus chapter 47 periodic longitude/distance and latitude tables, eccentricity factors and additional terms; retained. Geometric longitude needs nutation before apparent equatorial conversion. |
| Obliquity | Existing variable cubic mean obliquity and short true-obliquity correction are suitable here. The fixed 23.4397-degree constant belongs to the legacy equation-of-time routine, not RA/Dec. New horizon roots do not use that routine. |
| RA/Dec | Existing trigonometric conversion uses atan2 and includes lunar latitude correctly. Added reusable degree-based conversion for the nutation-corrected lunar longitude. Legacy lunar RA/Dec are unchanged. |
| Sidereal time | Missing; added UT-based Meeus chapter 12 rotation with the matching short equation of equinoxes. |
| Parallax / topocentric coordinates | Missing; added Meeus chapter 40 ellipsoidal sea-level observer correction for both bodies using their actual distances. |
| Altitude / azimuth | Missing; added both geocentric and topocentric unrefracted coordinates, north-zero eastward azimuth. |
| Semidiameter | Missing; added Yallop's parallax-based lunar SD and SD' and distance-dependent solar SD. |
| Refraction | Legacy solar events use a standard horizon threshold. New events explicitly use 34 arcminutes of standard horizon refraction; q geometry is unrefracted. |
| Sunset / moonset | Legacy sunset uses equation-of-time/hour-angle estimates with one refinement and has no moonset counterpart. Added a shared descending upper-limb root solver for either body, using continuously recalculated positions. |
| Units / wrapping | Existing angle normalization and radian/degree helpers retained. New azimuth differences wrap across zero; separation acos input is clamped. No rounded intermediates. |

No existing calculation path was replaced or modified: legacy astronomy
outputs have zero algorithmic change. `Calendar.js` is unchanged. The more
precise shared horizon evaluator is available to future callers independently
of Yallop; it does not embed calendar policy or a private alternate ephemeris.

## Reference comparison

Eight evening cases from Yallop Table 4 are tested without fitting constants.
Coordinates are used as printed. Residuals below are computed minus published q:

| Observation | Date | Category | Published q | Calculated q | Residual |
| --- | --- | --- | --- | --- | --- |
| 274 | 1984-10-26 | A | 2.409 | 2.407969 | −0.001031 |
| 270 | 1984-08-28 | A | 2.143 | 2.141287 | −0.001713 |
| 266 | 1984-06-01 | A | 2.100 | 2.100775 | +0.000775 |
| 131 | 1978-01-09 | B | 0.211 | 0.210821 | −0.000179 |
| 239 | 1989-05-05 | C | −0.133 | −0.132741 | +0.000259 |
| 278 | 1990-02-25 | D | −0.222 | −0.222283 | −0.000283 |
| 271 | 1984-09-25 | E | −0.248 | −0.249352 | −0.001352 |
| 275 | 1984-11-23 | F | −0.296 | −0.296375 | −0.000375 |

For the four detailed geometry fixtures (274, 270, 266, 275), absolute angular
residuals are below 0.05 degree and lag residuals below 0.09 minute. These are
consistent with rounded source columns, the low-precision solar ephemeris,
short nutation model and differing event definitions. The report does not
provide enough unrounded circumstances to attribute the small residuals
uniquely to ephemeris, Delta T, refraction or semidiameter. There is no evidence
here of a width-unit, topocentric/geocentric or best-time error; no empirical
offset has been applied. Category decisions close to thresholds remain
sensitive to these approximation errors.

## Limits and explicit failures

This is a sea-level, unobstructed-horizon, standard-atmosphere implementation;
no observer elevation, horizon dip, weather adjustment or polar fallback.
It deliberately rejects years outside **1600–2200** as
`OUTSIDE_RELIABLE_RANGE`; historical validation has not established accuracy
outside that conservative interval. This is an implementation support limit,
not a claim that the Meeus series cease to work at those dates. Historical
Delta T is uncertain, and modern UTC differs slightly from UT1.

The solver brackets at five-minute intervals and bisects to 0.1 second.
Extremely grazing crossings whose above-horizon interval is shorter than a
bracket can be missed near polar transitions; such evenings may report
`NO_SUNSET` or `NO_MOONSET`. A missing crossing never yields a category.
Moonset is sought from 12 hours before through 24 hours after sunset; absence
in that interval is reported explicitly. A lag of at most one second is
numerically coincident and rejected. A Moon center already below the horizon
at best time is rejected even when its refracted upper limb has not yet set.
Directed elongation must be below 90 degrees (early waxing half of the cycle).
No illumination cutoff is used.

Invalid results have `valid: false`, null category/q and a reason code;
computed event times are retained where available. Codes include
`INVALID_DATE`, `INVALID_COORDINATES`, `OUTSIDE_RELIABLE_RANGE`, `NO_SUNSET`,
`NO_MOONSET`, `MOONSET_BEFORE_SUNSET`, `MOON_BELOW_HORIZON`, `LAG_TOO_SHORT`,
`MOON_BELOW_HORIZON_AT_BEST_TIME`, `NOT_EARLY_WAXING_CRESCENT`, and
`NUMERICAL_FAILURE`. No A–F category is interpreted as a Boolean or month start.
