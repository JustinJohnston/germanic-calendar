# Nordberg sunset versus darkness audit

Diagnostic only: all production behavior and previous audits remain unchanged. The same offset0-11 criterion is applied independently to both boundary systems. Formal calendar nights and observational intercalation nights could differ; this audit selects neither as historical policy. No Yallop calculation participates.

## Method

Default location:34.2257,-117.189; America/Los_Angeles. Year Y uses winter solstice Y-1 and first astronomical conjunction >=solstice. Darkness openings use the unchanged Calendar APIs (-18-degree descending solar center, otherwise nattmal225degrees). Sunset openings use Astronomy.getPreviousSunset/getNextSunset, the existing normal physical sunset calculation; no twilight-derived approximation or fallback. getNextSunset is inclusive, so its strictly later successor is requested at opening+1ms. Ownership is [opening,next opening); exact-opening lookup is asserted. UTC timestamps retain engine millisecond precision.

Sunsets are counted by enumerating actual successive physical events, not Gregorian date differences. Missing containing events, missing successors, or a gap over27hours mark SUNSET_UNAVAILABLE; this conservative continuity guard prevents spanning missing polar sunsets and is not a replacement boundary. No sunset rule is silently inferred across such gaps.

Coverage:599 years; valid sunset classifications:599; unavailable:0. Numerical offsets change in75; intercalation classifications change in2.

Of the numerical changes, 40 increase the offset and 35 decrease it. This is event-dependent ownership, not a uniform shift. The normal physical sunset API uses its existing -0.833-degree horizon criterion and refinement; this audit does not replace it with the Yallop sunset root finder or alter its mathematics.

## Every numerical offset change

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 1609 | 15 | 16 | 15.694303669 | normal | normal | normal | 12 | 178.858040377 / normal |
| 1612 | 11 | 12 | 11.961229653 | intercalary | normal | normal | 12 | 212.241776955 / normal |
| 1616 | 28 | 27 | 27.809955579 | normal | normal | normal | 12 | 23.122410040 / normal |
| 1620 | 14 | 13 | 13.811986806 | normal | normal | normal | 12 | 193.483146382 / normal |
| 1624 | 30 | 29 | 29.178675208 | normal | normal | normal | 12 | 3.776789030 / normal |
| 1653 | 10 | 9 | 9.632417662 | intercalary | intercalary | intercalary | 13 | 250.306126416 / intercalary |
| 1657 | 25 | 24 | 24.513338530 | normal | normal | normal | 12 | 59.297877086 / normal |
| 1670 | 1 | 2 | 1.864093322 | intercalary | intercalary | intercalary | 13 | 335.787413708 / intercalary |
| 1671 | 20 | 21 | 20.621859259 | normal | normal | normal | 12 | 113.701273786 / normal |
| 1673 | 28 | 29 | 28.159665127 | normal | normal | normal | 12 | 17.962058799 / normal |
| 1674 | 16 | 17 | 16.890184225 | normal | normal | normal | 12 | 145.596430082 / normal |
| 1681 | 0 | 1 | 0.194450451 | intercalary | intercalary | intercalary | 12 | 357.853249182 / normal |
| 1690 | 21 | 20 | 20.567861458 | normal | normal | normal | 12 | 106.627217256 / normal |
| 1694 | 6 | 7 | 6.014309931 | intercalary | intercalary | intercalary | 13 | 278.030720417 / intercalary |
| 1713 | 6 | 7 | 6.412899225 | intercalary | intercalary | intercalary | 13 | 275.107958393 / intercalary |
| 1723 | 17 | 16 | 16.036657106 | normal | normal | normal | 12 | 173.321837754 / normal |
| 1727 | 2 | 1 | 1.448407951 | intercalary | intercalary | intercalary | 13 | 343.512524333 / intercalary |
| 1732 | 6 | 7 | 6.781688032 | intercalary | intercalary | intercalary | 13 | 278.021661664 / intercalary |
| 1733 | 25 | 26 | 25.563537037 | normal | normal | normal | 12 | 49.958411959 / normal |
| 1736 | 21 | 22 | 21.817890174 | normal | normal | normal | 12 | 87.341695739 / normal |
| 1743 | 5 | 6 | 5.136910810 | intercalary | intercalary | intercalary | 13 | 304.442524037 / intercalary |
| 1746 | 1 | 2 | 1.415566053 | intercalary | intercalary | intercalary | 14 | 341.800787529 / intercalary |
| 1747 | 20 | 21 | 20.176077199 | normal | normal | normal | 11 | 113.853976629 / normal |
| 1756 | 11 | 10 | 10.917240544 | intercalary | intercalary | intercalary | 12 | 218.296755592 / normal |
| 1760 | 28 | 27 | 27.215680926 | normal | normal | normal | 12 | 28.825774006 / normal |
| 1764 | 13 | 12 | 12.393610301 | normal | normal | normal | 12 | 199.713872196 / normal |
| 1766 | 20 | 21 | 20.538143067 | normal | normal | normal | 12 | 116.337688622 / normal |
| 1785 | 20 | 21 | 20.934527546 | normal | normal | normal | 12 | 113.018482879 / normal |
| 1793 | 23 | 22 | 22.315285718 | normal | normal | normal | 12 | 96.118032700 / normal |
| 1797 | 9 | 8 | 8.203802164 | intercalary | intercalary | intercalary | 13 | 267.365993380 / intercalary |
| 1805 | 10 | 11 | 10.064638519 | intercalary | intercalary | intercalary | 13 | 247.915970162 / intercalary |
| 1808 | 6 | 7 | 6.340630718 | intercalary | intercalary | intercalary | 13 | 277.507734203 / intercalary |
| 1809 | 25 | 26 | 25.103886597 | normal | normal | normal | 12 | 57.916074955 / normal |
| 1826 | 18 | 17 | 17.334864271 | normal | normal | normal | 12 | 142.040867780 / normal |
| 1830 | 5 | 4 | 4.099103391 | intercalary | intercalary | intercalary | 13 | 311.448909303 / intercalary |
| 1831 | 22 | 23 | 22.778640949 | normal | normal | normal | 12 | 81.769710360 / normal |
| 1859 | 14 | 13 | 13.136588924 | normal | normal | normal | 12 | 201.990395917 / normal |
| 1863 | 29 | 28 | 28.612965741 | normal | normal | normal | 12 | 11.987825500 / normal |
| 1867 | 15 | 14 | 14.986627442 | normal | normal | normal | 12 | 182.522487699 / normal |
| 1893 | 27 | 28 | 27.714525718 | normal | normal | normal | 12 | 22.786836268 / normal |
| 1896 | 24 | 23 | 23.861467766 | normal | normal | normal | 12 | 66.758678658 / normal |
| 1900 | 11 | 10 | 10.538481030 | intercalary | intercalary | intercalary | 13 | 235.992718124 / intercalary |
| 1929 | 20 | 19 | 19.933569896 | normal | normal | normal | 12 | 114.480851363 / normal |
| 1933 | 6 | 5 | 5.422241308 | intercalary | intercalary | intercalary | 13 | 285.379571026 / intercalary |
| 1954 | 13 | 14 | 13.950982986 | normal | normal | normal | 12 | 200.768206362 / normal |
| 1957 | 10 | 11 | 10.217608993 | intercalary | intercalary | intercalary | 13 | 236.391802633 / intercalary |
| 1966 | 1 | 0 | 0.807078623 | intercalary | intercalary | intercalary | 13 | 350.824957217 / normal |
| 1970 | 17 | 16 | 16.827359850 | normal | normal | normal | 12 | 160.970620538 / normal |
| 1999 | 27 | 26 | 26.576184826 | normal | normal | normal | 12 | 36.208976516 / normal |
| 2003 | 12 | 11 | 11.797262106 | normal | intercalary | normal | 12 | 206.919613051 / normal |
| 2015 | 0 | 1 | 0.106056308 | intercalary | intercalary | intercalary | 12 | 358.569595065 / normal |
| 2016 | 18 | 19 | 18.862695382 | normal | normal | normal | 12 | 137.039579226 / normal |
| 2018 | 26 | 27 | 26.409104178 | normal | normal | normal | 12 | 36.902890860 / normal |
| 2019 | 15 | 16 | 15.129240174 | normal | normal | normal | 12 | 168.956104784 / normal |
| 2032 | 22 | 21 | 21.757362095 | normal | normal | normal | 12 | 103.450668978 / normal |
| 2036 | 8 | 7 | 7.541772593 | intercalary | intercalary | intercalary | 13 | 274.588447160 / intercalary |
| 2039 | 4 | 5 | 4.249862315 | intercalary | intercalary | intercalary | 13 | 301.498630133 / intercalary |
| 2058 | 4 | 5 | 4.652617222 | intercalary | intercalary | intercalary | 13 | 296.732176552 / intercalary |
| 2065 | 17 | 16 | 16.712697442 | normal | normal | normal | 12 | 149.378788110 / normal |
| 2069 | 4 | 3 | 3.508092153 | intercalary | intercalary | intercalary | 13 | 318.818319357 / intercalary |
| 2073 | 19 | 18 | 18.302216227 | normal | normal | normal | 12 | 128.172333740 / normal |
| 2077 | 5 | 6 | 5.027669491 | intercalary | intercalary | intercalary | 13 | 297.708023804 / intercalary |
| 2078 | 23 | 24 | 23.800942801 | normal | normal | normal | 12 | 72.645823168 / normal |
| 2081 | 20 | 21 | 20.062342303 | normal | normal | normal | 12 | 106.934405889 / normal |
| 2088 | 3 | 4 | 3.398461435 | intercalary | intercalary | intercalary | 13 | 323.089435068 / intercalary |
| 2092 | 18 | 19 | 18.415602407 | normal | normal | normal | 12 | 132.815231273 / normal |
| 2106 | 15 | 14 | 14.363319352 | normal | normal | normal | 12 | 190.440540055 / normal |
| 2111 | 18 | 19 | 18.779953588 | normal | normal | normal | 12 | 136.245392385 / normal |
| 2130 | 19 | 20 | 19.180426725 | normal | normal | normal | 12 | 135.093390789 / normal |
| 2135 | 24 | 23 | 23.246944132 | normal | normal | normal | 12 | 74.060980493 / normal |
| 2139 | 10 | 9 | 9.931694965 | intercalary | intercalary | intercalary | 13 | 243.206795414 / intercalary |
| 2150 | 8 | 9 | 8.314001771 | intercalary | intercalary | intercalary | 13 | 268.759095179 / intercalary |
| 2153 | 4 | 5 | 4.586027894 | intercalary | intercalary | intercalary | 13 | 300.607424280 / intercalary |
| 2154 | 23 | 24 | 23.348040197 | normal | normal | normal | 12 | 78.600558082 / normal |
| 2172 | 5 | 4 | 4.858462338 | intercalary | intercalary | intercalary | 13 | 292.993573668 / intercalary |

## Every actual classification change

### 1612

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 1612 | 11 | 12 | 11.961229653 | intercalary | normal | normal | 12 | 212.241776955 / normal |

Solstice 1611-12-22T03:05:45.029Z; first conjunction 1612-01-03T02:09:55.271Z. Darkness solstice interval [1611-12-22T02:13:35.170Z, 1611-12-23T02:14:05.956Z); conjunction interval [1612-01-02T02:20:13.102Z, 1612-01-03T02:20:54.922Z). Sunset solstice interval [1611-12-22T00:43:40.916Z, 1611-12-23T00:44:11.583Z); conjunction interval [1612-01-03T00:51:23.608Z, 1612-01-04T00:52:10.413Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":3129859,"conjunctionDarkness":659651,"solsticeSunset":8524113,"conjunctionSunset":4711663}. Sunset transitions counted: 12; darkness: 11. Elapsed 287.069511667 hours. 

### 2003

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 2003 | 12 | 11 | 11.797262106 | normal | intercalary | normal | 12 | 206.919613051 / normal |

Solstice 2002-12-22T01:14:46.020Z; first conjunction 2003-01-02T20:22:49.466Z. Darkness solstice interval [2002-12-21T02:12:23.986Z, 2002-12-22T02:12:53.281Z); conjunction interval [2003-01-02T02:19:29.004Z, 2003-01-03T02:20:10.704Z). Sunset solstice interval [2002-12-22T00:43:01.750Z, 2002-12-23T00:43:32.291Z); conjunction interval [2003-01-02T00:49:57.732Z, 2003-01-03T00:50:43.387Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":3487261,"conjunctionDarkness":21441238,"solsticeSunset":1904270,"conjunctionSunset":16073921}. Sunset transitions counted: 11; darkness: 12. Elapsed 283.134290556 hours. 


## Previous ten discriminating cases

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 1612 | 11 | 12 | 11.961229653 | intercalary | normal | normal | 12 | 212.241776955 / normal |
| 1680 | 11 | 11 | 11.307341424 | intercalary | intercalary | normal | 13 | 233.210774249 / intercalary |
| 1699 | 11 | 11 | 11.165347604 | intercalary | intercalary | normal | 13 | 233.800652331 / intercalary |
| 1775 | 11 | 11 | 11.309827280 | intercalary | intercalary | normal | 12 | 219.992899048 / normal |
| 1794 | 11 | 11 | 11.679064780 | intercalary | intercalary | normal | 12 | 224.355285369 / normal |
| 1851 | 11 | 11 | 11.296531111 | intercalary | intercalary | normal | 12 | 220.286295344 / normal |
| 1870 | 11 | 11 | 11.237375810 | intercalary | intercalary | normal | 12 | 214.085453980 / normal |
| 1889 | 11 | 11 | 11.503374769 | intercalary | intercalary | normal | 12 | 212.391842963 / normal |
| 2033 | 11 | 11 | 11.097858391 | intercalary | intercalary | normal | 13 | 231.651193789 / intercalary |
| 2185 | 11 | 11 | 11.666473275 | intercalary | intercalary | normal | 13 | 229.092120011 / intercalary |

## 1612 detailed timeline

### 1612

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 1612 | 11 | 12 | 11.961229653 | intercalary | normal | normal | 12 | 212.241776955 / normal |

Solstice 1611-12-22T03:05:45.029Z; first conjunction 1612-01-03T02:09:55.271Z. Darkness solstice interval [1611-12-22T02:13:35.170Z, 1611-12-23T02:14:05.956Z); conjunction interval [1612-01-02T02:20:13.102Z, 1612-01-03T02:20:54.922Z). Sunset solstice interval [1611-12-22T00:43:40.916Z, 1611-12-23T00:44:11.583Z); conjunction interval [1612-01-03T00:51:23.608Z, 1612-01-04T00:52:10.413Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":3129859,"conjunctionDarkness":659651,"solsticeSunset":8524113,"conjunctionSunset":4711663}. Sunset transitions counted: 12; darkness: 11. Elapsed 287.069511667 hours. 

| Event (chronological) | UTC |
| --- | --- |
| Sunset solstice-night opening | 1611-12-22T00:43:40.916Z |
| Darkness solstice-night opening | 1611-12-22T02:13:35.170Z |
| Solstice | 1611-12-22T03:05:45.029Z |
| Preceding sunset near conjunction | 1612-01-02T00:50:37.910Z |
| Darkness conjunction-night opening | 1612-01-02T02:20:13.102Z |
| Sunset conjunction-night opening | 1612-01-03T00:51:23.608Z |
| Conjunction | 1612-01-03T02:09:55.271Z |
| Next darkness after conjunction | 1612-01-03T02:20:54.922Z |
| Next sunset after conjunction | 1612-01-04T00:52:10.413Z |

The independently counted containing-opening difference is darkness11, sunset12. The conjunction is assigned to the most recent physical sunset, not to the nearest sunset. All traversed sunset openings, including the one preceding conjunction, are retained in JSON. Nearest sunset to conjunction:4711663ms; nearest darkness:659651ms. Solstice distances:8524113ms sunset,3129859ms darkness.

## Independently important years

### 1623

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 1623 | 11 | 11 | 10.367376134 | intercalary | intercalary | intercalary | 13 | 224.470936632 / normal |

Solstice 1622-12-21T18:59:39.557Z; first conjunction 1623-01-01T03:48:40.855Z. Darkness solstice interval [1622-12-21T02:13:14.658Z, 1622-12-22T02:13:44.622Z); conjunction interval [1623-01-01T02:19:44.900Z, 1623-01-02T02:20:26.174Z). Sunset solstice interval [1622-12-21T00:43:20.627Z, 1622-12-22T00:43:50.234Z); conjunction interval [1623-01-01T00:50:07.362Z, 1623-01-02T00:50:52.297Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":26045065,"conjunctionDarkness":5335955,"solsticeSunset":20650677,"conjunctionSunset":10713493}. Sunset transitions counted: 11; darkness: 11. Elapsed 248.817027222 hours. 

### 1737

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 1737 | 11 | 11 | 10.713114039 | intercalary | intercalary | intercalary | 13 | 221.855907155 / normal |

Solstice 1736-12-21T11:28:31.851Z; first conjunction 1737-01-01T04:35:24.904Z. Darkness solstice interval [1736-12-21T02:13:10.944Z, 1736-12-22T02:13:41.203Z); conjunction interval [1737-01-01T02:19:44.029Z, 1737-01-02T02:20:25.518Z). Sunset solstice interval [1736-12-21T00:43:17.867Z, 1736-12-22T00:43:47.921Z); conjunction interval [1737-01-01T00:50:09.007Z, 1737-01-02T00:50:54.282Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":33320907,"conjunctionDarkness":8140875,"solsticeSunset":38713984,"conjunctionSunset":13515897}. Sunset transitions counted: 11; darkness: 11. Elapsed 257.114736944 hours. 

### 1756

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 1756 | 11 | 10 | 10.917240544 | intercalary | intercalary | intercalary | 12 | 218.296755592 / normal |

Solstice 1755-12-22T02:05:39.240Z; first conjunction 1756-01-02T00:06:28.823Z. Darkness solstice interval [1755-12-21T02:12:50.849Z, 1755-12-22T02:13:20.336Z); conjunction interval [1756-01-01T02:19:16.701Z, 1756-01-02T02:19:57.675Z). Sunset solstice interval [1755-12-22T00:43:27.273Z, 1755-12-23T00:43:57.930Z); conjunction interval [1756-01-01T00:49:39.700Z, 1756-01-02T00:50:24.254Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":461096,"conjunctionDarkness":8008852,"solsticeSunset":4931967,"conjunctionSunset":2635431}. Sunset transitions counted: 10; darkness: 11. Elapsed 262.013773056 hours. Independent context: intercalary (user-supplied independent conclusion).

### 1966

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 1966 | 1 | 0 | 0.807078623 | intercalary | intercalary | intercalary | 13 | 350.824957217 / normal |

Solstice 1965-12-22T01:40:39.439Z; first conjunction 1965-12-22T21:02:51.032Z. Darkness solstice interval [1965-12-21T02:12:27.426Z, 1965-12-22T02:12:56.737Z); conjunction interval [1965-12-22T02:12:56.737Z, 1965-12-23T02:13:27.280Z). Sunset solstice interval [1965-12-22T00:43:05.008Z, 1965-12-23T00:43:35.549Z); conjunction interval [1965-12-22T00:43:05.008Z, 1965-12-23T00:43:35.549Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":1937298,"conjunctionDarkness":18636248,"solsticeSunset":3454431,"conjunctionSunset":13244517}. Sunset transitions counted: 0; darkness: 1. Elapsed 19.369886944 hours. 

### 2015

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 2015 | 0 | 1 | 0.106056308 | intercalary | intercalary | intercalary | 12 | 358.569595065 / normal |

Solstice 2014-12-21T23:03:05.916Z; first conjunction 2014-12-22T01:35:49.181Z. Darkness solstice interval [2014-12-21T02:12:25.943Z, 2014-12-22T02:12:55.334Z); conjunction interval [2014-12-21T02:12:25.943Z, 2014-12-22T02:12:55.334Z). Sunset solstice interval [2014-12-21T00:42:34.712Z, 2014-12-22T00:43:03.793Z); conjunction interval [2014-12-22T00:43:03.793Z, 2014-12-23T00:43:34.472Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":11389418,"conjunctionDarkness":2226153,"solsticeSunset":5997877,"conjunctionSunset":3165388}. Sunset transitions counted: 1; darkness: 0. Elapsed 2.545351389 hours. Independent context: intercalary (user-supplied independent conclusion).

### 2033

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 2033 | 11 | 11 | 11.097858391 | intercalary | intercalary | normal | 13 | 231.651193789 / intercalary |

Solstice 2032-12-21T07:56:02.560Z; first conjunction 2033-01-01T10:16:57.525Z. Darkness solstice interval [2032-12-21T02:12:42.386Z, 2032-12-22T02:13:12.538Z); conjunction interval [2033-01-01T02:19:14.581Z, 2033-01-02T02:19:56.029Z). Sunset solstice interval [2032-12-21T00:42:50.972Z, 2032-12-22T00:43:21.051Z); conjunction interval [2033-01-01T00:49:42.478Z, 2033-01-02T00:50:27.799Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":20600174,"conjunctionDarkness":28662944,"solsticeSunset":25991588,"conjunctionSunset":34035047}. Sunset transitions counted: 11; darkness: 11. Elapsed 266.348601389 hours. 

### 2109

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 2109 | 11 | 11 | 10.644095856 | intercalary | intercalary | intercalary | 13 | 221.426786515 / normal |

Solstice 2108-12-21T18:34:15.413Z; first conjunction 2109-01-01T10:01:45.295Z. Darkness solstice interval [2108-12-21T02:12:21.358Z, 2108-12-22T02:12:50.870Z); conjunction interval [2109-01-01T02:18:47.545Z, 2109-01-02T02:19:28.564Z). Sunset solstice interval [2108-12-21T00:42:30.338Z, 2108-12-22T00:42:59.632Z); conjunction interval [2109-01-01T00:49:14.209Z, 2109-01-02T00:49:58.960Z).

Nearest-boundary distances (integer ms): {"solsticeDarkness":27515457,"conjunctionDarkness":27777750,"solsticeSunset":22124219,"conjunctionSunset":33151086}. Sunset transitions counted: 11; darkness: 11. Elapsed 255.458300556 hours. 


## DIAGNOSTIC COMPARISON ONLY: anchors

The anchors are not ground truth and their corrections depend on the existing angle predicate. In particular the supplied independent intercalary expectations for1756 and2015 must not be overridden by anchor counts. Percentages do not rank historical correctness.

| Rule | Valid anchor comparisons | Intercalary /13 | Intercalary /12 | Normal /12 | Normal /13 | Disagreements | Agreement % |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| darknessPrediction | 592 | 213 | 17 | 357 | 5 | 22 | 96.283783784 |
| sunsetPrediction | 592 | 213 | 17 | 357 | 5 | 22 | 96.283783784 |
| elapsed11DayPrediction | 592 | 209 | 11 | 363 | 9 | 20 | 96.621621622 |
| existingAnglePrediction | 592 | 206 | 0 | 374 | 12 | 12 | 97.972972973 |

Sunset versus elapsed classification differences:1680, 1699, 1775, 1794, 1851, 1870, 1889, 2003, 2033, 2185. Sunset versus existing angle differences:1623, 1642, 1643, 1661, 1662, 1681, 1737, 1756, 1757, 1775, 1776, 1794, 1795, 1813, 1814, 1832, 1833, 1851, 1852, 1870, 1871, 1889, 1966, 2003, 2015, 2034, 2052, 2109, 2128, 2129, 2148, 2166, 2167, 2186.

## Offset distributions

| Offset | Darkness | Sunset |
| ---: | ---: | ---: |
| 0 | 11 | 10 |
| 1 | 17 | 17 |
| 2 | 24 | 25 |
| 3 | 19 | 19 |
| 4 | 21 | 20 |
| 5 | 19 | 19 |
| 6 | 21 | 18 |
| 7 | 19 | 24 |
| 8 | 20 | 19 |
| 9 | 21 | 23 |
| 10 | 20 | 18 |
| 11 | 21 | 21 |
| 12 | 20 | 21 |
| 13 | 18 | 18 |
| 14 | 24 | 25 |
| 15 | 19 | 15 |
| 16 | 19 | 23 |
| 17 | 20 | 19 |
| 18 | 22 | 19 |
| 19 | 20 | 22 |
| 20 | 21 | 17 |
| 21 | 20 | 24 |
| 22 | 19 | 19 |
| 23 | 20 | 20 |
| 24 | 19 | 20 |
| 25 | 24 | 21 |
| 26 | 19 | 21 |
| 27 | 17 | 18 |
| 28 | 23 | 22 |
| 29 | 16 | 17 |
| 30 | 6 | 5 |

## All observed boundary-change transitions

| Darkness -> Sunset | Years |
| --- | ---: |
| 0->0 | 9 |
| 0->1 | 2 |
| 1->0 | 1 |
| 1->1 | 14 |
| 1->2 | 2 |
| 2->1 | 1 |
| 2->2 | 23 |
| 3->3 | 18 |
| 3->4 | 1 |
| 4->3 | 1 |
| 4->4 | 17 |
| 4->5 | 3 |
| 5->4 | 2 |
| 5->5 | 15 |
| 5->6 | 2 |
| 6->5 | 1 |
| 6->6 | 16 |
| 6->7 | 4 |
| 7->7 | 19 |
| 8->7 | 1 |
| 8->8 | 18 |
| 8->9 | 1 |
| 9->8 | 1 |
| 9->9 | 20 |
| 10->9 | 2 |
| 10->10 | 16 |
| 10->11 | 2 |
| 11->10 | 2 |
| 11->11 | 18 |
| 11->12 | 1 |
| 12->11 | 1 |
| 12->12 | 19 |
| 13->12 | 1 |
| 13->13 | 16 |
| 13->14 | 1 |
| 14->13 | 2 |
| 14->14 | 22 |
| 15->14 | 2 |
| 15->15 | 15 |
| 15->16 | 2 |
| 16->16 | 18 |
| 16->17 | 1 |
| 17->16 | 3 |
| 17->17 | 17 |
| 18->17 | 1 |
| 18->18 | 18 |
| 18->19 | 3 |
| 19->18 | 1 |
| 19->19 | 18 |
| 19->20 | 1 |
| 20->19 | 1 |
| 20->20 | 15 |
| 20->21 | 5 |
| 21->20 | 1 |
| 21->21 | 18 |
| 21->22 | 1 |
| 22->21 | 1 |
| 22->22 | 17 |
| 22->23 | 1 |
| 23->22 | 1 |
| 23->23 | 17 |
| 23->24 | 2 |
| 24->23 | 2 |
| 24->24 | 17 |
| 25->24 | 1 |
| 25->25 | 21 |
| 25->26 | 2 |
| 26->26 | 18 |
| 26->27 | 1 |
| 27->26 | 1 |
| 27->27 | 15 |
| 27->28 | 1 |
| 28->27 | 2 |
| 28->28 | 20 |
| 28->29 | 1 |
| 29->28 | 1 |
| 29->29 | 15 |
| 30->29 | 1 |
| 30->30 | 5 |

## Boundary sensitivity around offsets11/12

All four nearest-boundary distances for every year with either offset11 or12 appear below and in JSON. Distances use both adjacent openings. Five closest cases for each distance follow. These are proximity measurements, not independently validated astronomical error bounds.

| Year | Solstice sunset ms | Conjunction sunset ms | Solstice darkness ms | Conjunction darkness ms |
| ---: | ---: | ---: | ---: | ---: |
| 1612 | 8524113 | 4711663 | 3129859 | 659651 |
| 1623 | 20650677 | 10713493 | 26045065 | 5335955 |
| 1631 | 24961475 | 36542998 | 30355645 | 41912505 |
| 1642 | 32597254 | 9194379 | 27203273 | 3818498 |
| 1650 | 27624505 | 36773341 | 22230676 | 31401559 |
| 1661 | 1127027 | 9249942 | 6520902 | 3875765 |
| 1680 | 34266750 | 8136679 | 39660482 | 13509122 |
| 1699 | 18579579 | 32450792 | 13186141 | 27076234 |
| 1718 | 14535267 | 28260310 | 19928657 | 33633233 |
| 1737 | 38713984 | 13515897 | 33320907 | 8140875 |
| 1745 | 33265894 | 17403718 | 27872644 | 22770838 |
| 1756 | 4931967 | 2635431 | 461096 | 8008852 |
| 1764 | 131146 | 33675435 | 5262136 | 28305879 |
| 1775 | 28471574 | 2125253 | 33864565 | 7497023 |
| 1794 | 24247941 | 3939605 | 18855220 | 9309663 |
| 1805 | 4769155 | 441856 | 10162314 | 4934792 |
| 1813 | 8830731 | 26694530 | 14223396 | 32062821 |
| 1832 | 42139367 | 8782525 | 38898183 | 3411952 |
| 1851 | 10448512 | 35653357 | 5056183 | 30280601 |
| 1870 | 22777673 | 2689637 | 28169915 | 8060729 |
| 1889 | 30014804 | 13350684 | 24622840 | 18720063 |
| 1900 | 795848 | 39496290 | 4596537 | 41572401 |
| 1908 | 3104262 | 11260025 | 8496235 | 16627708 |
| 1919 | 32513371 | 27248075 | 37905714 | 21873696 |
| 1927 | 36582757 | 15806210 | 41974692 | 21172157 |
| 1946 | 15648239 | 41935120 | 10256499 | 36566778 |
| 1957 | 13385397 | 5041753 | 18777429 | 333042 |
| 1965 | 17602285 | 13446464 | 22993995 | 18813074 |
| 1984 | 35242319 | 15907126 | 29850798 | 10538113 |
| 2003 | 1904270 | 16073921 | 3487261 | 21441238 |
| 2014 | 27119454 | 37481437 | 32511098 | 32107741 |
| 2022 | 31433399 | 22652483 | 36824874 | 28018047 |
| 2033 | 25991588 | 34035047 | 20600174 | 28662944 |
| 2041 | 21008076 | 20621919 | 15616759 | 25985693 |
| 2052 | 7754356 | 8119436 | 13145720 | 2748957 |
| 2071 | 41039979 | 41139052 | 39998531 | 35766374 |
| 2098 | 6830974 | 37152316 | 1439627 | 42515242 |
| 2109 | 22124219 | 33151086 | 27515457 | 27777750 |
| 2117 | 26935087 | 4222351 | 32326491 | 9587909 |
| 2128 | 31036336 | 23973801 | 25645217 | 18601936 |
| 2136 | 25472201 | 30348223 | 20080852 | 35712096 |
| 2147 | 2824222 | 25721726 | 8215392 | 20351373 |
| 2166 | 36226551 | 19034510 | 41617692 | 13665741 |
| 2185 | 16443692 | 12830130 | 11052632 | 18197269 |

### Closest solsticeDarkness

- 1756: 461096ms (7.684933333minutes).
- 2098: 1439627ms (23.993783333minutes).
- 1612: 3129859ms (52.164316667minutes).
- 2003: 3487261ms (58.121016667minutes).
- 1900: 4596537ms (76.608950000minutes).

### Closest conjunctionDarkness

- 1957: 333042ms (5.550700000minutes).
- 1612: 659651ms (10.994183333minutes).
- 2052: 2748957ms (45.815950000minutes).
- 1832: 3411952ms (56.865866667minutes).
- 1642: 3818498ms (63.641633333minutes).

### Closest solsticeSunset

- 1764: 131146ms (2.185766667minutes).
- 1900: 795848ms (13.264133333minutes).
- 1661: 1127027ms (18.783783333minutes).
- 2003: 1904270ms (31.737833333minutes).
- 2147: 2824222ms (47.070366667minutes).

### Closest conjunctionSunset

- 1805: 441856ms (7.364266667minutes).
- 1775: 2125253ms (35.420883333minutes).
- 1756: 2635431ms (43.923850000minutes).
- 1870: 2689637ms (44.827283333minutes).
- 1794: 3939605ms (65.660083333minutes).

## Existing API limitations retained

| Year | Darkness offset | Sunset offset | Elapsed days | Darkness | Sunset | Elapsed | Anchor months | Angle / old result |
| ---: | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 1601 | 14 | 14 | 14.067729375 | normal | normal | normal | unavailable | 198.356126569 / normal |
| 1746 | 1 | 2 | 1.415566053 | intercalary | intercalary | intercalary | 14 | 341.800787529 / intercalary |
| 1747 | 20 | 21 | 20.176077199 | normal | normal | normal | 11 | 113.853976629 / normal |
| 1887 | 4 | 4 | 3.524128692 | intercalary | intercalary | intercalary | 14 | 316.536527585 / intercalary |
| 1888 | 22 | 22 | 22.231739225 | normal | normal | normal | 11 | 88.215638474 / normal |
| 1968 | 9 | 9 | 8.598328889 | intercalary | intercalary | intercalary | 14 | 246.080852319 / intercalary |
| 1969 | 28 | 28 | 27.415462407 | normal | normal | normal | 11 | 28.761054818 / normal |

Sunset resolves the particular 1612 classification toward normal and creates an intercalary classification for2003 relative to darkness. It relocates rather than eliminates delimiter sensitivity: the full cutoff sensitivity table includes events minutes from sunset or darkness. The other nine previous discriminating cases remain intercalary under sunset. All seven specially requested years remain intercalary;1756 moves11->10,1966 moves1->0,and2015 moves0->1,while1623,1737,2033,and2109 retain11. Thus2015 no longer has same-sunset-night ownership, but its intercalary prediction persists. None of these consequences chooses historical correctness or changes formal calendar boundaries.

- 1601: Cannot assign Germanic night: OUTSIDE_RELIABLE_RANGE; anchor count unavailable.
- 1746: INVALID_ANCHOR_SPAN; anchor count 14.
- 1747: INVALID_ANCHOR_SPAN; anchor count 11.
- 1887: INVALID_ANCHOR_SPAN; anchor count 14.
- 1888: INVALID_ANCHOR_SPAN; anchor count 11.
- 1968: INVALID_ANCHOR_SPAN; anchor count 14.
- 1969: INVALID_ANCHOR_SPAN; anchor count 11.

Sunset-unavailable years:none at this location. Numerical offset shifts can occur without crossing11/12; the separate complete tables prevent conflating these effects. Any changed classification reflects event ownership under a different delimiter, not a fitted threshold or evidence by itself of historical correctness.

## Reproduction and checks

`node scripts/audit-nordberg-sunset-vs-darkness.mjs`. Assertions cover599 event pairs, predecessor<solstice<=selected conjunction, exact reproduction of previous event timestamps and darkness offsets, valid half-open containing intervals, physical successive sunsets, inclusive ownership at sunset, nonnegative integer offsets, all ten offset11 cases, all independently important years, and unchanged source hashes. JSON contains every year and all traversed sunset openings. Previous audits are not overwritten.
