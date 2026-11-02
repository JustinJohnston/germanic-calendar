# Nordberg intercalation audit

Production behavior is unchanged and integration remains paused. This tests the user-specified Nordberg-attributed rule literally as elapsed time; it does not authenticate the historical attribution or choose a traditional counting convention. Existing engine results are not independently validated ephemerides.

## Method and year association

A Germanic year is labeled here by the Gregorian year of its starting Afteryule Full Moon (ordinarily January or February; existing corrections can push an anomalous start into March). The regulating solstice is in the preceding Gregorian year: solstice 1965 predicts Germanic year 1966. For each June probe, the unchanged public getGermanicYearBoundaries API supplies both established anchors, including its existing corrections. Anchor classification is their integer k difference (12 normal, 13 intercalary). It therefore is not independent of the old angle predicate used by those corrections.

NORDBERG_ELAPSED_TIME_TEST: select the first engine astronomical conjunction strictly after the solstice; elapsed integer timestamp milliseconds <=950400000 predicts intercalary. No civil dates, phase labels, night counts, crescents, or illumination enter this classification. Positions for the old predicate use Astronomy.observe unchanged. Tested 592 of the 599 requested years. Unavailable through the unchanged public boundary API: [{"year":1601,"reason":"Cannot assign Germanic night: OUTSIDE_RELIABLE_RANGE"}]. Its sequential corrections require earlier boundary years outside the reliable night-boundary range; those years are excluded rather than reconstructed with a different anchor algorithm. This comparison uses anchor k counts, not experimental CSV availability.

NORDBERG_NIGHT_COUNT_DIAGNOSTIC independently counts boundaries in (solstice, conjunction], using actual adjacent Germanic boundaries. This affects no classification. Location: 34.2257, -117.189, America/Los_Angeles.

## 1965/1966 reproduction

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1966 | 1965-12-22T01:40:39.439Z | 1965-12-22T21:02:51.032Z | 69731593 | 19.369886944 | 0.807078623 | -10.192921377 | true / intercalary | 13 | 350.824957217 / false |

Both timestamps exactly match the event-level audit to the engine's millisecond precision.

## Twelve known conflicts

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1623 | 1622-12-21T18:59:39.557Z | 1623-01-01T03:48:40.855Z | 895741298 | 248.817027222 | 10.367376134 | -0.632623866 | true / intercalary | 13 | 224.470936632 / false |
| 1643 | 1642-12-21T15:38:41.786Z | 1642-12-21T18:37:08.247Z | 10706461 | 2.974016944 | 0.123917373 | -10.876082627 | true / intercalary | 13 | 358.277899300 / false |
| 1737 | 1736-12-21T11:28:31.851Z | 1737-01-01T04:35:24.904Z | 925613053 | 257.114736944 | 10.713114039 | -0.286885961 | true / intercalary | 13 | 221.855907155 / false |
| 1757 | 1756-12-21T07:51:08.170Z | 1756-12-21T15:22:59.448Z | 27111278 | 7.530910556 | 0.313787940 | -10.686212060 | true / intercalary | 13 | 355.508740143 / false |
| 1776 | 1775-12-21T22:39:21.436Z | 1775-12-22T15:01:10.083Z | 58908647 | 16.363513056 | 0.681813044 | -10.318186956 | true / intercalary | 13 | 350.903358722 / false |
| 1795 | 1794-12-21T13:24:07.449Z | 1794-12-22T09:04:29.648Z | 70822199 | 19.672833056 | 0.819701377 | -10.180298623 | true / intercalary | 13 | 350.359898000 / false |
| 1852 | 1851-12-22T09:28:30.641Z | 1851-12-22T15:34:12.812Z | 21942171 | 6.095047500 | 0.253960313 | -10.746039687 | true / intercalary | 13 | 356.843228026 / false |
| 1871 | 1870-12-22T00:13:11.115Z | 1870-12-22T12:18:46.265Z | 43535150 | 12.093097222 | 0.503879051 | -10.496120949 | true / intercalary | 13 | 353.004885418 / false |
| 1966 | 1965-12-22T01:40:39.439Z | 1965-12-22T21:02:51.032Z | 69731593 | 19.369886944 | 0.807078623 | -10.192921377 | true / intercalary | 13 | 350.824957217 / false |
| 2109 | 2108-12-21T18:34:15.413Z | 2109-01-01T10:01:45.295Z | 919649882 | 255.458300556 | 10.644095856 | -0.355904144 | true / intercalary | 13 | 221.426786515 / false |
| 2129 | 2128-12-21T15:12:05.356Z | 2128-12-21T23:08:08.593Z | 28563237 | 7.934232500 | 0.330593021 | -10.669406979 | true / intercalary | 13 | 355.259861340 / false |
| 2148 | 2147-12-22T05:45:03.912Z | 2147-12-22T21:31:41.724Z | 56797812 | 15.777170000 | 0.657382083 | -10.342617917 | true / intercalary | 13 | 351.493434162 / false |

Lower-bound group (<225 deg): 1623: 10.367376134 days; 1737: 10.713114039 days; 2109: 10.644095856 days.

Upper-bound group (>350 deg): 1643: 2.974016944 hours; 1757: 7.530910556 hours; 1776: 16.363513056 hours; 1795: 19.672833056 hours; 1852: 6.095047500 hours; 1871: 12.093097222 hours; 1966: 19.369886944 hours; 2129: 7.934232500 hours; 2148: 15.777170000 hours.

Nordberg classifies 12/12 as intercalary.

## Twenty-four neighboring controls

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1622 | 1621-12-21T13:07:36.427Z | 1622-01-11T18:10:51.395Z | 1832594968 | 509.054157778 | 21.210589907 | 10.210589907 | false / normal | 12 | 96.984016902 / false |
| 1624 | 1623-12-22T00:52:02.864Z | 1624-01-20T05:09:20.402Z | 2521037538 | 700.288205000 | 29.178675208 | 18.178675208 | false / normal | 12 | 3.776789030 / false |
| 1642 | 1641-12-21T09:46:47.136Z | 1642-01-01T03:23:36.891Z | 927409755 | 257.613820833 | 10.733909201 | -0.266090799 | true / intercalary | 12 | 224.747643692 / false |
| 1644 | 1643-12-21T21:27:35.040Z | 1644-01-09T19:28:30.169Z | 1634455129 | 454.015313611 | 18.917304734 | 7.917304734 | false / normal | 12 | 137.610468446 / false |
| 1736 | 1735-12-22T05:27:34.743Z | 1736-01-13T01:05:20.454Z | 1885065711 | 523.629364167 | 21.817890174 | 10.817890174 | false / normal | 12 | 87.341695739 / false |
| 1738 | 1737-12-21T17:13:23.303Z | 1738-01-20T03:51:03.881Z | 2543860578 | 706.627938333 | 29.442830764 | 18.442830764 | false / normal | 12 | 1.075745815 / false |
| 1756 | 1755-12-22T02:05:39.240Z | 1756-01-02T00:06:28.823Z | 943249583 | 262.013773056 | 10.917240544 | -0.082759456 | true / intercalary | 12 | 218.296755592 / false |
| 1758 | 1757-12-21T13:41:58.333Z | 1758-01-09T18:00:02.500Z | 1657084167 | 460.301157500 | 19.179214896 | 8.179214896 | false / normal | 12 | 134.812350220 / false |
| 1775 | 1774-12-21T16:49:05.333Z | 1775-01-02T00:15:14.410Z | 977169077 | 271.435854722 | 11.309827280 | 0.309827280 | false / normal | 12 | 219.992899048 / false |
| 1777 | 1776-12-21T04:31:01.612Z | 1777-01-09T15:47:37.461Z | 1682195849 | 467.276624722 | 19.469859363 | 8.469859363 | false / normal | 12 | 129.805352252 / false |
| 1794 | 1793-12-21T07:27:24.432Z | 1794-01-01T23:45:15.629Z | 1009071197 | 280.297554722 | 11.679064780 | 0.679064780 | false / normal | 12 | 224.355285369 / false |
| 1796 | 1795-12-21T19:17:57.909Z | 1796-01-10T06:14:21.539Z | 1680983630 | 466.939897222 | 19.455829051 | 8.455829051 | false / normal | 12 | 122.492187962 / false |
| 1851 | 1850-12-22T03:37:23.642Z | 1851-01-02T10:44:23.930Z | 976020288 | 271.116746667 | 11.296531111 | 0.296531111 | false / normal | 12 | 220.286295344 / false |
| 1853 | 1852-12-21T15:12:23.450Z | 1853-01-09T15:53:15.156Z | 1644051706 | 456.681029444 | 19.028376227 | 8.028376227 | false / normal | 12 | 125.776386064 / false |
| 1870 | 1869-12-21T18:23:47.022Z | 1870-01-02T00:05:36.292Z | 970909270 | 269.697019444 | 11.237375810 | 0.237375810 | false / normal | 12 | 214.085453980 / false |
| 1872 | 1871-12-22T05:59:06.048Z | 1872-01-10T14:58:01.609Z | 1673935561 | 464.982100278 | 19.374254178 | 8.374254178 | false / normal | 12 | 129.348373368 / false |
| 1965 | 1964-12-21T19:49:50.259Z | 1965-01-02T21:06:51.680Z | 1041421421 | 289.283728056 | 12.053488669 | 1.053488669 | false / normal | 12 | 218.272232036 / false |
| 1967 | 1966-12-22T07:28:08.444Z | 1967-01-10T18:06:01.771Z | 1679873327 | 466.631479722 | 19.442978322 | 8.442978322 | false / normal | 12 | 116.155440845 / false |
| 2108 | 2107-12-22T12:41:52.115Z | 2108-01-13T04:07:11.437Z | 1869919322 | 519.422033889 | 21.642584745 | 10.642584745 | false / normal | 12 | 89.991936697 / false |
| 2110 | 2109-12-22T00:26:54.340Z | 2110-01-20T10:17:52.780Z | 2541058440 | 705.849566667 | 29.410398611 | 18.410398611 | false / normal | 12 | 1.000485440 / false |
| 2128 | 2127-12-22T09:19:55.919Z | 2128-01-02T07:29:03.134Z | 943747215 | 262.152004167 | 10.923000174 | -0.076999826 | true / intercalary | 12 | 219.512598198 / false |
| 2130 | 2129-12-21T21:00:20.507Z | 2130-01-10T01:20:09.376Z | 1657188869 | 460.330241389 | 19.180426725 | 8.180426725 | false / normal | 12 | 135.093390789 / false |
| 2147 | 2146-12-21T23:55:44.833Z | 2147-01-02T07:58:26.347Z | 979361514 | 272.044865000 | 11.335202708 | 0.335202708 | false / normal | 12 | 222.314920027 / false |
| 2149 | 2148-12-21T11:29:41.547Z | 2149-01-09T21:12:03.784Z | 1676542237 | 465.706176944 | 19.404424039 | 8.404424039 | false / normal | 12 | 128.701035217 / false |

Control disagreements: 1642, 1756, 2128.

## Full-range comparison

Additional integrity failures are excluded from binary classification below. The requested 12/13 assertion initially exposed these failures; it is enforced on every classified row, and invalid rows remain explicitly recorded. Their cause is not repaired or adjudicated in this audit. These additional public-API failures mean the earlier twelve-conflict list was not a complete production integrity assessment.

| Year | API month count | Start anchor UTC | End anchor UTC |
| ---: | ---: | --- | --- |
| 1746 | 14 | 1746-01-07T15:59:02.628Z | 1747-02-25T05:18:17.534Z |
| 1747 | 11 | 1747-02-25T05:18:17.534Z | 1748-01-15T17:36:46.337Z |
| 1887 | 14 | 1887-01-09T22:32:12.556Z | 1888-02-27T11:57:36.151Z |
| 1888 | 11 | 1888-02-27T11:57:36.151Z | 1889-01-17T05:36:52.619Z |
| 1968 | 14 | 1968-01-15T16:11:11.190Z | 1969-03-04T05:16:59.870Z |
| 1969 | 11 | 1969-03-04T05:16:59.870Z | 1970-01-22T12:55:19.555Z |

Astronomical predictions for all seven excluded years are retained separately in JSON (excludedDiagnostics). Thus all 599 years have a conjunction/solstice prediction, while only 592 enter the binary anchor comparison.

Cell percentages below use all 592 tested years as denominator.

| Anchor / prediction | Nordberg count (%) | Existing angle count (%) |
| --- | ---: | ---: |
| anchorIntercalaryPredictedIntercalary | 209 (35.304054054) | 206 (34.797297297) |
| anchorIntercalaryPredictedNormal | 9 (1.520270270) | 12 (2.027027027) |
| anchorNormalPredictedNormal | 363 (61.317567568) | 374 (63.175675676) |
| anchorNormalPredictedIntercalary | 11 (1.858108108) | 0 (0.000000000) |

nordberg: {"total":592,"anchorNormal":374,"anchorIntercalary":218,"predictedNormal":372,"predictedIntercalary":220,"disagreements":20,"agreementPercentage":96.62162162162163}
existingAngle: {"total":592,"anchorNormal":374,"anchorIntercalary":218,"predictedNormal":386,"predictedIntercalary":206,"disagreements":12,"agreementPercentage":97.97297297297297}

New disagreements outside the known twelve: 1642, 1661, 1662, 1680, 1681, 1699, 1756, 1813, 1814, 1832, 1833, 2015, 2033, 2034, 2052, 2128, 2166, 2167, 2185, 2186.

## Every Nordberg disagreement

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1642 | 1641-12-21T09:46:47.136Z | 1642-01-01T03:23:36.891Z | 927409755 | 257.613820833 | 10.733909201 | -0.266090799 | true / intercalary | 12 | 224.747643692 / false |
| 1661 | 1660-12-21T00:24:52.339Z | 1661-01-01T03:24:47.769Z | 961195430 | 266.998730556 | 11.124947106 | 0.124947106 | false / normal | 13 | 228.848577376 / true |
| 1662 | 1661-12-21T06:14:26.671Z | 1661-12-21T14:08:42.003Z | 28455332 | 7.904258889 | 0.329344120 | -10.670655880 | true / intercalary | 12 | 355.980308750 / false |
| 1680 | 1679-12-21T15:12:42.327Z | 1680-01-01T22:35:16.626Z | 976954299 | 271.376194167 | 11.307341424 | 0.307341424 | false / normal | 13 | 233.210774249 / true |
| 1681 | 1680-12-20T21:05:18.908Z | 1680-12-21T01:45:19.427Z | 16800519 | 4.666810833 | 0.194450451 | -10.805549549 | true / intercalary | 12 | 357.853249182 / false |
| 1699 | 1698-12-21T05:53:08.156Z | 1699-01-01T09:51:14.189Z | 964686033 | 267.968342500 | 11.165347604 | 0.165347604 | false / normal | 13 | 233.800652331 / true |
| 1756 | 1755-12-22T02:05:39.240Z | 1756-01-02T00:06:28.823Z | 943249583 | 262.013773056 | 10.917240544 | -0.082759456 | true / intercalary | 12 | 218.296755592 / false |
| 1813 | 1812-12-21T22:16:15.243Z | 1813-01-02T17:26:16.435Z | 1019401192 | 283.166997778 | 11.798624907 | 0.798624907 | false / normal | 13 | 227.682289005 / true |
| 1814 | 1813-12-22T04:06:50.114Z | 1813-12-22T19:14:14.224Z | 54444110 | 15.123363889 | 0.630140162 | -10.369859838 | true / intercalary | 12 | 353.170580655 / false |
| 1832 | 1831-12-22T13:01:16.318Z | 1832-01-03T03:17:03.078Z | 1001746760 | 278.262988889 | 11.594291204 | 0.594291204 | false / normal | 13 | 226.450739535 / true |
| 1833 | 1832-12-21T18:51:38.153Z | 1832-12-22T02:35:19.533Z | 27821380 | 7.728161111 | 0.322006713 | -10.677993287 | true / intercalary | 12 | 356.419329195 / false |
| 2015 | 2014-12-21T23:03:05.916Z | 2014-12-22T01:35:49.181Z | 9163265 | 2.545351389 | 0.106056308 | -10.893943692 | true / intercalary | 12 | 358.569595065 / false |
| 2033 | 2032-12-21T07:56:02.560Z | 2033-01-01T10:16:57.525Z | 958854965 | 266.348601389 | 11.097858391 | 0.097858391 | false / normal | 13 | 231.651193789 / true |
| 2034 | 2033-12-21T13:45:32.404Z | 2033-12-21T18:46:31.760Z | 18059356 | 5.016487778 | 0.209020324 | -10.790979676 | true / intercalary | 12 | 357.529043970 / false |
| 2052 | 2051-12-21T22:33:46.166Z | 2052-01-02T03:05:17.271Z | 966691105 | 268.525306944 | 11.188554456 | 0.188554456 | false / normal | 13 | 235.264346973 / true |
| 2128 | 2127-12-22T09:19:55.919Z | 2128-01-02T07:29:03.134Z | 943747215 | 262.152004167 | 10.923000174 | -0.076999826 | true / intercalary | 12 | 219.512598198 / false |
| 2166 | 2165-12-21T14:39:12.203Z | 2166-01-02T06:07:14.582Z | 1006082379 | 279.467327500 | 11.644471979 | 0.644471979 | false / normal | 13 | 226.846888788 / true |
| 2167 | 2166-12-21T20:31:51.934Z | 2166-12-22T13:03:26.035Z | 59494101 | 16.526139167 | 0.688589132 | -10.311410868 | true / intercalary | 12 | 352.113081089 / false |
| 2185 | 2184-12-21T05:16:42.263Z | 2185-01-01T21:16:25.554Z | 1007983291 | 279.995358611 | 11.666473275 | 0.666473275 | false / normal | 13 | 229.092120011 / true |
| 2186 | 2185-12-21T11:10:14.061Z | 2185-12-21T21:25:28.957Z | 36914896 | 10.254137778 | 0.427255741 | -10.572744259 | true / intercalary | 12 | 355.335515157 / false |

| Year | State | Illumination fraction | Age days | Solstice-containing boundary UTC | Conjunction-containing boundary UTC | Boundaries crossed |
| ---: | --- | ---: | ---: | --- | --- | ---: |
| 1642 | Waning Gibbous; waning | 0.8544796081400011 | 18.708943931385875 | 1641-12-21T02:13:23.863Z | 1642-01-01T02:19:58.393Z | 11 |
| 1661 | Waning Gibbous; waning | 0.8287715335622801 | 18.390006127301604 | 1660-12-20T02:13:03.589Z | 1661-01-01T02:20:12.004Z | 12 |
| 1662 | New Moon; waning | 0.003117213101998584 | 29.33473876072094 | 1661-12-21T02:13:25.775Z | 1661-12-21T02:13:25.775Z | 0 |
| 1680 | Waning Gibbous; waning | 0.7995651161905132 | 18.370189019478858 | 1679-12-21T02:13:12.697Z | 1680-01-01T02:19:44.366Z | 11 |
| 1681 | New Moon; waning | 0.0022514007547029258 | 29.60231047309935 | 1680-12-20T02:13:05.403Z | 1680-12-20T02:13:05.403Z | 0 |
| 1699 | Waning Gibbous; waning | 0.7955778887594267 | 18.639387181960046 | 1698-12-21T02:13:22.015Z | 1699-01-01T02:19:57.955Z | 11 |
| 1756 | Waning Gibbous; waning | 0.892408258839084 | 18.539053642656654 | 1755-12-21T02:12:50.849Z | 1756-01-01T02:19:16.701Z | 11 |
| 1813 | Waning Gibbous; waning | 0.8373287212589209 | 17.921376498881727 | 1812-12-21T02:12:49.004Z | 1813-01-02T02:19:57.359Z | 12 |
| 1814 | New Moon; waning | 0.004360218520329473 | 29.1820409479551 | 1813-12-22T02:13:11.077Z | 1813-12-22T02:13:11.077Z | 0 |
| 1832 | Waning Gibbous; waning | 0.8451377049374227 | 18.223937549162656 | 1831-12-22T02:12:58.135Z | 1832-01-03T02:20:11.126Z | 12 |
| 1833 | New Moon; waning | 0.0014441794928825025 | 29.408063920680434 | 1832-12-21T02:12:50.756Z | 1832-12-22T02:13:20.551Z | 1 |
| 2015 | New Moon; waning | 0.0019073715299906535 | 29.438125615473837 | 2014-12-21T02:12:25.943Z | 2014-12-21T02:12:25.943Z | 0 |
| 2033 | Waning Gibbous; waning | 0.8100392881787671 | 18.46055285865441 | 2032-12-21T02:12:42.386Z | 2033-01-01T02:19:14.581Z | 11 |
| 2034 | New Moon; waning | 0.0023127024868112023 | 29.504424650687724 | 2033-12-21T02:12:35.123Z | 2033-12-21T02:12:35.123Z | 0 |
| 2052 | Waning Gibbous; waning | 0.7850259958671438 | 18.539645643904805 | 2051-12-21T02:12:22.512Z | 2052-01-02T02:19:28.314Z | 12 |
| 2128 | Waning Gibbous; waning | 0.8856870757828774 | 18.513349416665733 | 2127-12-22T02:12:30.702Z | 2128-01-02T02:19:01.198Z | 11 |
| 2166 | Waning Gibbous; waning | 0.8425779833660983 | 17.946391869336367 | 2165-12-21T02:12:20.246Z | 2166-01-02T02:19:28.841Z | 12 |
| 2167 | New Moon; waning | 0.005996121080285244 | 29.058289519045502 | 2166-12-21T02:12:13.007Z | 2166-12-22T02:12:42.353Z | 1 |
| 2185 | Waning Gibbous; waning | 0.8281361886978853 | 18.094374641776085 | 2184-12-21T02:12:29.631Z | 2185-01-01T02:19:01.401Z | 11 |
| 2186 | New Moon; waning | 0.0025566553438945983 | 29.370846800971776 | 2185-12-21T02:12:22.271Z | 2185-12-21T02:12:22.271Z | 0 |

## Threshold distribution and separation

Nearest-rank quantiles across all 599 astronomical predictions (days, probabilities 0/0.05/0.25/0.5/0.75/0.95/1): {"0":0.10605630787037038,"1":29.788075034722223,"0.05":1.5200092476851852,"0.25":7.473027800925926,"0.5":14.677606423611111,"0.75":22.167095127314816,"0.95":28.18471306712963}. Closest-case and threshold-window tables likewise include all 599, with unavailable/invalid anchor counts shown explicitly.

Largest anchor-intercalary interval: year 1813, 11.798624907 days. Smallest anchor-normal interval: year 2015, 0.106056308 days. Signed separation: -11.692568600 days; populations overlap; no single elapsed-time threshold cleanly separates them. No threshold was fitted.

### Three closest cases to 9 days

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1892 | 1891-12-22T02:40:49.058Z | 1891-12-31T03:19:54.411Z | 779945353 | 216.651486944 | 9.027145289 | -1.972854711 | true / intercalary | 13 | 257.772464054 / true |
| 1911 | 1910-12-22T17:12:12.117Z | 1910-12-31T16:20:59.184Z | 774527067 | 215.146407500 | 8.964433646 | -2.035566354 | true / intercalary | 13 | 261.638796210 / true |
| 1987 | 1986-12-22T04:01:50.506Z | 1986-12-31T03:09:47.660Z | 774477154 | 215.132542778 | 8.963855949 | -2.036144051 | true / intercalary | 13 | 244.338407631 / true |

### Three closest cases to 10 days

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1767 | 1766-12-21T18:04:17.160Z | 1766-12-31T16:38:59.088Z | 858881928 | 238.578313333 | 9.940763056 | -1.059236944 | true / intercalary | 13 | 240.471242460 / true |
| 2158 | 2157-12-21T15:55:12.321Z | 2157-12-31T17:25:11.672Z | 869399351 | 241.499819722 | 10.062492488 | -0.937507512 | true / intercalary | 13 | 247.945677141 / true |
| 1805 | 1804-12-21T23:23:55.293Z | 1805-01-01T00:57:00.061Z | 869584768 | 241.551324444 | 10.064638519 | -0.935361481 | true / intercalary | 13 | 247.915970162 / true |

### Three closest cases to 11 days

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 2071 | 2070-12-21T13:19:10.319Z | 2071-01-01T12:15:07.368Z | 946557049 | 262.932513611 | 10.955521400 | -0.044478600 | true / intercalary | 13 | 234.305108491 / true |
| 2128 | 2127-12-22T09:19:55.919Z | 2128-01-02T07:29:03.134Z | 943747215 | 262.152004167 | 10.923000174 | -0.076999826 | true / intercalary | 12 | 219.512598198 / false |
| 1756 | 1755-12-22T02:05:39.240Z | 1756-01-02T00:06:28.823Z | 943249583 | 262.013773056 | 10.917240544 | -0.082759456 | true / intercalary | 12 | 218.296755592 / false |

### Three closest cases to 12 days

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1612 | 1611-12-22T03:05:45.029Z | 1612-01-03T02:09:55.271Z | 1033450242 | 287.069511667 | 11.961229653 | 0.961229653 | false / normal | 12 | 212.241776955 / false |
| 1965 | 1964-12-21T19:49:50.259Z | 1965-01-02T21:06:51.680Z | 1041421421 | 289.283728056 | 12.053488669 | 1.053488669 | false / normal | 12 | 218.272232036 / false |
| 1908 | 1907-12-22T23:51:29.543Z | 1908-01-03T21:43:17.112Z | 1029107569 | 285.863213611 | 11.910967234 | 0.910967234 | false / normal | 12 | 215.253962048 / false |

### Three closest cases to 13 days

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1707 | 1706-12-22T04:36:55.212Z | 1707-01-04T03:11:12.620Z | 1118057408 | 310.571502222 | 12.940479259 | 1.940479259 | false / normal | 12 | 213.514246236 / false |
| 1897 | 1896-12-21T07:29:32.509Z | 1897-01-03T06:03:20.174Z | 1118027665 | 310.563240278 | 12.940135012 | 1.940135012 | false / normal | 12 | 193.323235490 / false |
| 1802 | 1801-12-22T06:01:49.393Z | 1802-01-04T08:13:22.572Z | 1131093179 | 314.192549722 | 13.091356238 | 2.091356238 | false / normal | 12 | 203.465810419 / false |

## All cases within 24 hours of eleven days

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1604 | 1603-12-22T04:14:17.526Z | 1604-01-01T09:48:59.072Z | 884081546 | 245.578207222 | 10.232425301 | -0.767574699 | true / intercalary | 13 | 229.660610778 / true |
| 1612 | 1611-12-22T03:05:45.029Z | 1612-01-03T02:09:55.271Z | 1033450242 | 287.069511667 | 11.961229653 | 0.961229653 | false / normal | 12 | 212.241776955 / false |
| 1623 | 1622-12-21T18:59:39.557Z | 1623-01-01T03:48:40.855Z | 895741298 | 248.817027222 | 10.367376134 | -0.632623866 | true / intercalary | 13 | 224.470936632 / false |
| 1631 | 1630-12-21T17:47:49.001Z | 1631-01-02T14:42:36.406Z | 1025687405 | 284.913168056 | 11.871382002 | 0.871382002 | false / normal | 12 | 206.478186065 / false |
| 1642 | 1641-12-21T09:46:47.136Z | 1642-01-01T03:23:36.891Z | 927409755 | 257.613820833 | 10.733909201 | -0.266090799 | true / intercalary | 12 | 224.747643692 / false |
| 1661 | 1660-12-21T00:24:52.339Z | 1661-01-01T03:24:47.769Z | 961195430 | 266.998730556 | 11.124947106 | 0.124947106 | false / normal | 13 | 228.848577376 / true |
| 1680 | 1679-12-21T15:12:42.327Z | 1680-01-01T22:35:16.626Z | 976954299 | 271.376194167 | 11.307341424 | 0.307341424 | false / normal | 13 | 233.210774249 / true |
| 1699 | 1698-12-21T05:53:08.156Z | 1699-01-01T09:51:14.189Z | 964686033 | 267.968342500 | 11.165347604 | 0.165347604 | false / normal | 13 | 233.800652331 / true |
| 1718 | 1717-12-21T20:41:22.869Z | 1718-01-01T16:59:38.449Z | 937095580 | 260.304327778 | 10.846013657 | -0.153986343 | true / intercalary | 13 | 228.923230179 / true |
| 1737 | 1736-12-21T11:28:31.851Z | 1737-01-01T04:35:24.904Z | 925613053 | 257.114736944 | 10.713114039 | -0.286885961 | true / intercalary | 13 | 221.855907155 / false |
| 1756 | 1755-12-22T02:05:39.240Z | 1756-01-02T00:06:28.823Z | 943249583 | 262.013773056 | 10.917240544 | -0.082759456 | true / intercalary | 12 | 218.296755592 / false |
| 1775 | 1774-12-21T16:49:05.333Z | 1775-01-02T00:15:14.410Z | 977169077 | 271.435854722 | 11.309827280 | 0.309827280 | false / normal | 12 | 219.992899048 / false |
| 1786 | 1785-12-21T08:46:50.224Z | 1785-12-31T12:44:17.729Z | 878247505 | 243.957640278 | 10.164901678 | -0.835098322 | true / intercalary | 13 | 245.556822474 / true |
| 1794 | 1793-12-21T07:27:24.432Z | 1794-01-01T23:45:15.629Z | 1009071197 | 280.297554722 | 11.679064780 | 0.679064780 | false / normal | 12 | 224.355285369 / false |
| 1805 | 1804-12-21T23:23:55.293Z | 1805-01-01T00:57:00.061Z | 869584768 | 241.551324444 | 10.064638519 | -0.935361481 | true / intercalary | 13 | 247.915970162 / true |
| 1813 | 1812-12-21T22:16:15.243Z | 1813-01-02T17:26:16.435Z | 1019401192 | 283.166997778 | 11.798624907 | 0.798624907 | false / normal | 13 | 227.682289005 / true |
| 1832 | 1831-12-22T13:01:16.318Z | 1832-01-03T03:17:03.078Z | 1001746760 | 278.262988889 | 11.594291204 | 0.594291204 | false / normal | 13 | 226.450739535 / true |
| 1851 | 1850-12-22T03:37:23.642Z | 1851-01-02T10:44:23.930Z | 976020288 | 271.116746667 | 11.296531111 | 0.296531111 | false / normal | 12 | 220.286295344 / false |
| 1870 | 1869-12-21T18:23:47.022Z | 1870-01-02T00:05:36.292Z | 970909270 | 269.697019444 | 11.237375810 | 0.237375810 | false / normal | 12 | 214.085453980 / false |
| 1881 | 1880-12-21T10:18:35.549Z | 1880-12-31T13:56:32.775Z | 877077226 | 243.632562778 | 10.151356782 | -0.848643218 | true / intercalary | 13 | 231.742670914 / true |
| 1889 | 1888-12-21T09:03:19.186Z | 1889-01-01T21:08:10.766Z | 993891580 | 276.080994444 | 11.503374769 | 0.503374769 | false / normal | 12 | 212.391842963 / false |
| 1900 | 1899-12-22T00:56:28.720Z | 1900-01-01T13:51:53.481Z | 910524761 | 252.923544722 | 10.538481030 | -0.461518970 | true / intercalary | 13 | 235.992718124 / true |
| 1908 | 1907-12-22T23:51:29.543Z | 1908-01-03T21:43:17.112Z | 1029107569 | 285.863213611 | 11.910967234 | 0.910967234 | false / normal | 12 | 215.253962048 / false |
| 1919 | 1918-12-22T15:41:29.258Z | 1919-01-02T08:23:48.369Z | 924139111 | 256.705308611 | 10.696054525 | -0.303945475 | true / intercalary | 13 | 240.588593624 / true |
| 1938 | 1937-12-22T06:22:07.539Z | 1938-01-01T18:58:14.719Z | 909367180 | 252.601994444 | 10.525083102 | -0.474916898 | true / intercalary | 13 | 241.385166029 / true |
| 1957 | 1956-12-21T21:00:06.581Z | 1957-01-01T02:13:27.998Z | 882801417 | 245.222615833 | 10.217608993 | -0.782391007 | true / intercalary | 13 | 236.391802633 / true |
| 1976 | 1975-12-22T11:45:43.913Z | 1976-01-01T14:39:57.968Z | 874454055 | 242.903904167 | 10.120996007 | -0.879003993 | true / intercalary | 13 | 229.045416951 / true |
| 1984 | 1983-12-22T10:30:14.679Z | 1984-01-03T05:15:34.842Z | 1017920163 | 282.755600833 | 11.781483368 | 0.781483368 | false / normal | 12 | 211.687067242 / false |
| 1995 | 1994-12-22T02:22:49.338Z | 1995-01-01T10:55:36.001Z | 894766663 | 248.546295278 | 10.356095637 | -0.643904363 | true / intercalary | 13 | 225.250032468 / true |
| 2003 | 2002-12-22T01:14:46.020Z | 2003-01-02T20:22:49.466Z | 1019283446 | 283.134290556 | 11.797262106 | 0.797262106 | false / normal | 12 | 206.919613051 / false |
| 2014 | 2013-12-21T17:11:11.672Z | 2014-01-01T11:14:08.721Z | 928977049 | 258.049180278 | 10.752049178 | -0.247950822 | true / intercalary | 13 | 226.990198463 / true |
| 2033 | 2032-12-21T07:56:02.560Z | 2033-01-01T10:16:57.525Z | 958854965 | 266.348601389 | 11.097858391 | 0.097858391 | false / normal | 13 | 231.651193789 / true |
| 2052 | 2051-12-21T22:33:46.166Z | 2052-01-02T03:05:17.271Z | 966691105 | 268.525306944 | 11.188554456 | 0.188554456 | false / normal | 13 | 235.264346973 / true |
| 2071 | 2070-12-21T13:19:10.319Z | 2071-01-01T12:15:07.368Z | 946557049 | 262.932513611 | 10.955521400 | -0.044478600 | true / intercalary | 13 | 234.305108491 / true |
| 2090 | 2089-12-21T03:51:51.060Z | 2089-12-31T19:56:34.419Z | 921883359 | 256.078710833 | 10.669946285 | -0.330053715 | true / intercalary | 13 | 228.027631689 / true |
| 2109 | 2108-12-21T18:34:15.413Z | 2109-01-01T10:01:45.295Z | 919649882 | 255.458300556 | 10.644095856 | -0.355904144 | true / intercalary | 13 | 221.426786515 / false |
| 2128 | 2127-12-22T09:19:55.919Z | 2128-01-02T07:29:03.134Z | 943747215 | 262.152004167 | 10.923000174 | -0.076999826 | true / intercalary | 12 | 219.512598198 / false |
| 2147 | 2146-12-21T23:55:44.833Z | 2147-01-02T07:58:26.347Z | 979361514 | 272.044865000 | 11.335202708 | 0.335202708 | false / normal | 12 | 222.314920027 / false |
| 2158 | 2157-12-21T15:55:12.321Z | 2157-12-31T17:25:11.672Z | 869399351 | 241.499819722 | 10.062492488 | -0.937507512 | true / intercalary | 13 | 247.945677141 / true |
| 2166 | 2165-12-21T14:39:12.203Z | 2166-01-02T06:07:14.582Z | 1006082379 | 279.467327500 | 11.644471979 | 0.644471979 | false / normal | 13 | 226.846888788 / true |
| 2185 | 2184-12-21T05:16:42.263Z | 2185-01-01T21:16:25.554Z | 1007983291 | 279.995358611 | 11.666473275 | 0.666473275 | false / normal | 13 | 229.092120011 / true |

## All cases within six hours of eleven days

| Year | Solstice UTC | Next conjunction UTC | Delta ms | Hours | Days | Days minus 11 | <=11 / prediction | Anchor months | Angle / old leap |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| 1661 | 1660-12-21T00:24:52.339Z | 1661-01-01T03:24:47.769Z | 961195430 | 266.998730556 | 11.124947106 | 0.124947106 | false / normal | 13 | 228.848577376 / true |
| 1699 | 1698-12-21T05:53:08.156Z | 1699-01-01T09:51:14.189Z | 964686033 | 267.968342500 | 11.165347604 | 0.165347604 | false / normal | 13 | 233.800652331 / true |
| 1718 | 1717-12-21T20:41:22.869Z | 1718-01-01T16:59:38.449Z | 937095580 | 260.304327778 | 10.846013657 | -0.153986343 | true / intercalary | 13 | 228.923230179 / true |
| 1756 | 1755-12-22T02:05:39.240Z | 1756-01-02T00:06:28.823Z | 943249583 | 262.013773056 | 10.917240544 | -0.082759456 | true / intercalary | 12 | 218.296755592 / false |
| 1870 | 1869-12-21T18:23:47.022Z | 1870-01-02T00:05:36.292Z | 970909270 | 269.697019444 | 11.237375810 | 0.237375810 | false / normal | 12 | 214.085453980 / false |
| 2014 | 2013-12-21T17:11:11.672Z | 2014-01-01T11:14:08.721Z | 928977049 | 258.049180278 | 10.752049178 | -0.247950822 | true / intercalary | 13 | 226.990198463 / true |
| 2033 | 2032-12-21T07:56:02.560Z | 2033-01-01T10:16:57.525Z | 958854965 | 266.348601389 | 11.097858391 | 0.097858391 | false / normal | 13 | 231.651193789 / true |
| 2052 | 2051-12-21T22:33:46.166Z | 2052-01-02T03:05:17.271Z | 966691105 | 268.525306944 | 11.188554456 | 0.188554456 | false / normal | 13 | 235.264346973 / true |
| 2071 | 2070-12-21T13:19:10.319Z | 2071-01-01T12:15:07.368Z | 946557049 | 262.932513611 | 10.955521400 | -0.044478600 | true / intercalary | 13 | 234.305108491 / true |
| 2128 | 2127-12-22T09:19:55.919Z | 2128-01-02T07:29:03.134Z | 943747215 | 262.152004167 | 10.923000174 | -0.076999826 | true / intercalary | 12 | 219.512598198 / false |

## Traditional-night diagnostic and angle relationship

Boundary-count histogram (count: years): {"0":11,"1":16,"2":24,"3":19,"4":20,"5":19,"6":21,"7":19,"8":20,"9":20,"10":20,"11":21,"12":20,"13":18,"14":23,"15":19,"16":19,"17":20,"18":22,"19":20,"20":20,"21":20,"22":18,"23":20,"24":19,"25":24,"26":19,"27":17,"28":22,"29":16,"30":6}. Every year's individual count and both containing boundaries are in JSON. For 1966, 1 boundary occurs between solstice and conjunction. Inclusive traditional counting remains undecided.

Pearson correlation between directed cycle angle and days to next conjunction: -0.998580054. Larger angle generally means less time to conjunction; nonuniform lunar motion prevents a fixed angle from being an exact elapsed-time proxy. The >350-deg failures place conjunction very soon after solstice, which the old upper exclusion nevertheless calls normal. The three lower-bound failures and their elapsed intervals are explicitly listed above. Similar behavior suggests a related astronomical phenomenon; it does not establish the historical origin or intended equivalence of the angle rule.

## Reproduction and integrity

`node scripts/audit-nordberg-intercalation.mjs`. Assertions verify finite timestamps, positive intervals, prior conjunction <= solstice < selected conjunction, 12/13 anchor counts, unique complete year coverage, all twelve known conflicts, and exact 1966 event reproduction. Agreement is never asserted. Only this script and its Markdown/JSON outputs are created; production sources and tests are unchanged.
