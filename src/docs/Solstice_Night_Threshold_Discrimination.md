# Solstice night threshold discrimination

Hypothesis only: NORMAL through Night16 / INTERCALARY from17. Production behavior is unchanged. All calculations below reuse the existing tested audit JSON; no599-year astronomical or lunar-sequence run was repeated. SOLSTICE-CONTAINING LUNAR MONTH is neutral and unnamed. I=intercalary; N=normal. Numbered-night ownership remains the accepted half-open containment semantics.

## 1. Complete threshold sequence

| Normal through N | Intercalary begins | Conjunction disagreements | Angle | Elapsed | Valid anchors | Supplied expectations contradicted |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 14 | 15 | 84 | 106 | 94 | 94 | 0 |
| 15 | 16 | 64 | 86 | 74 | 74 | 0 |
| 16 | 17 | 44 | 66 | 54 | 54 | 0 |
| 17 | 18 | 24 | 46 | 34 | 34 | 1 |
| 18 | 19 | 22 | 40 | 22 | 28 | 3 |
| 19 | 20 | 43 | 51 | 33 | 45 | 4 |
| 20 | 21 | 63 | 71 | 53 | 65 | 4 |

## 2. Proposed16/17 result

599 solstices1601-2199 correspond to following years1602-2200. Normal:324; intercalary:275. Anchor/sunset comparisons retain missing or invalid entries and use their available denominator. Comparators are diagnostic only; no majority vote establishes correctness.

| Comparator | Available | Agreements | Disagreements | Agreement % |
| --- | ---: | ---: | ---: | ---: |
| conjunction | 599 | 555 | 44 | 92.654424040 |
| angle | 599 | 533 | 66 | 88.981636060 |
| elapsed | 599 | 545 | 54 | 90.984974958 |
| sunset | 598 | 554 | 44 | 92.642140468 |
| anchor | 592 | 538 | 54 | 90.878378378 |
| supplied | 6 | 6 | 0 | 100.000000000 |

## 3. Every conjunction-rule disagreement (night, then year)

| Year | Night | Length | Threshold | Conjunction | Offset | Elapsed days to next conjunction | Angle | Elapsed | Sunset | Anchors |
| ---: | ---: | ---: | --- | --- | ---: | ---: | --- | --- | --- | --- |
| 1662 | 1 | 30 | N | I | 0 | 0.32934412037037036 | N | I | I | 12 |
| 1631 | 17 | 29 | I | N | 12 | 11.871382002314816 | N | N | N | 12 |
| 1650 | 17 | 29 | I | N | 12 | 12.111199837962962 | N | N | N | 12 |
| 1669 | 17 | 30 | I | N | 13 | 12.508999618055556 | N | N | N | 12 |
| 1688 | 17 | 29 | I | N | 13 | 12.856522349537038 | N | N | N | 12 |
| 1707 | 17 | 29 | I | N | 13 | 12.94047925925926 | N | N | N | 12 |
| 1745 | 17 | 30 | I | N | 12 | 12.419377395833333 | N | N | N | 12 |
| 1783 | 17 | 30 | I | N | 13 | 12.681773865740741 | N | N | N | 12 |
| 1802 | 17 | 30 | I | N | 13 | 13.091356238425925 | N | N | N | 12 |
| 1897 | 17 | 30 | I | N | 13 | 12.940135011574075 | N | N | N | 12 |
| 1954 | 17 | 30 | I | N | 13 | 13.95098298611111 | N | N | N | 12 |
| 1965 | 17 | 30 | I | N | 12 | 12.053488668981482 | N | N | N | 12 |
| 2003 | 17 | 30 | I | N | 12 | 11.797262106481481 | N | N | I | 12 |
| 2022 | 17 | 29 | I | N | 12 | 12.107045879629629 | N | N | N | 12 |
| 2060 | 17 | 29 | I | N | 13 | 12.806969710648149 | N | N | N | 12 |
| 2079 | 17 | 29 | I | N | 13 | 12.786131087962962 | N | N | N | 12 |
| 2098 | 17 | 29 | I | N | 12 | 12.496797094907407 | N | N | N | 12 |
| 2117 | 17 | 30 | I | N | 12 | 12.268273819444444 | N | N | N | 12 |
| 2136 | 17 | 29 | I | N | 12 | 12.359743472222222 | N | N | N | 12 |
| 2174 | 17 | 30 | I | N | 13 | 13.105030613425926 | N | N | N | 12 |
| 2193 | 17 | 29 | I | N | 13 | 13.335896238425926 | N | N | N | 12 |
| 1813 | 18 | 30 | I | N | 12 | 11.798624907407408 | I | N | N | 13 |
| 1832 | 18 | 30 | I | N | 12 | 11.594291203703703 | I | N | N | 13 |
| 1908 | 18 | 30 | I | N | 12 | 11.910967233796296 | N | N | N | 12 |
| 1927 | 18 | 30 | I | N | 12 | 12.245903645833334 | N | N | N | 12 |
| 1946 | 18 | 30 | I | N | 12 | 12.309562997685186 | N | N | N | 12 |
| 1984 | 18 | 30 | I | N | 12 | 11.781483368055556 | N | N | N | 12 |
| 2041 | 18 | 30 | I | N | 12 | 12.524006377314814 | N | N | N | 12 |
| 2052 | 18 | 29 | I | N | 12 | 11.188554456018519 | I | N | N | 13 |
| 2147 | 18 | 30 | I | N | 12 | 11.335202708333334 | N | N | N | 12 |
| 2166 | 18 | 29 | I | N | 12 | 11.644471979166667 | I | N | N | 13 |
| 1661 | 19 | 30 | I | N | 12 | 11.124947106481482 | I | N | N | 13 |
| 1624 | 29 | 29 | I | N | 30 | 29.178675208333335 | N | N | N | 12 |
| 1738 | 29 | 29 | I | N | 30 | 29.44283076388889 | N | N | N | 12 |
| 2072 | 29 | 29 | I | N | 30 | 29.47994556712963 | N | N | N | 12 |
| 2110 | 29 | 30 | I | N | 30 | 29.410398611111113 | N | N | N | 12 |
| 1700 | 30 | 30 | I | N | 30 | 29.689318078703703 | N | N | N | 12 |
| 1719 | 30 | 30 | I | N | 29 | 29.420909618055557 | N | N | N | 12 |
| 1863 | 30 | 30 | I | N | 29 | 28.61296574074074 | N | N | N | 12 |
| 1920 | 30 | 30 | I | N | 30 | 29.33285025462963 | N | N | N | 12 |
| 1939 | 30 | 30 | I | N | 29 | 29.050785219907407 | N | N | N | 12 |
| 1977 | 30 | 30 | I | N | 29 | 28.858137037037036 | N | N | N | 12 |
| 2053 | 30 | 30 | I | N | 29 | 29.788075034722223 | N | N | N | 12 |
| 2091 | 30 | 30 | I | N | 29 | 29.282698796296295 | N | N | N | 12 |

Night15: 0 conjunction disagreements.
Night16: 0 conjunction disagreements.
Night17: 20 conjunction disagreements.
Night18: 10 conjunction disagreements.
Night19: 1 conjunction disagreements.
Night20: 0 conjunction disagreements.

## 4-6. Complete Night15-20 records, including separate Night16 and17 tables

### Night 15 (20 cases)

| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1609 | 1608-12-21T09:39:01.735Z | 15 | 30 | 15 / 0 | waxing | N | N | N | N | 12 | none independent supplied |
| 1620 | 1619-12-22T01:30:58.788Z | 15 | 30 | 15 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 1666 | 1665-12-21T05:44:43.209Z | 15 | 30 | 16 / -1 | waxing | N | N | N | N | 12 | none independent supplied |
| 1677 | 1676-12-20T21:37:48.065Z | 15 | 29 | 15 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 1734 | 1733-12-21T17:43:21.504Z | 15 | 29 | 14 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1753 | 1752-12-21T08:32:28.079Z | 15 | 29 | 14 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1772 | 1771-12-21T23:17:50.543Z | 15 | 30 | 15 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 1791 | 1790-12-21T13:52:52.165Z | 15 | 29 | 15 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 1810 | 1809-12-22T04:37:55.059Z | 15 | 29 | 14 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1829 | 1828-12-21T19:18:06.410Z | 15 | 30 | 15 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 1848 | 1847-12-22T10:04:53.199Z | 15 | 29 | 14 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1886 | 1885-12-21T15:27:56.305Z | 15 | 30 | 15 / 0 | waxing | N | N | N | N | 12 | none independent supplied |
| 1905 | 1904-12-22T06:13:57.292Z | 15 | 30 | 15 / 0 | waxing | N | N | N | N | 12 | none independent supplied |
| 1943 | 1942-12-22T11:39:27.038Z | 15 | 30 | 15 / 0 | waxing | N | N | N | N | 12 | none independent supplied |
| 1962 | 1961-12-22T02:19:40.489Z | 15 | 29 | 14 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 2011 | 2010-12-21T23:38:26.473Z | 15 | 29 | 15 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 2106 | 2105-12-22T01:03:26.746Z | 15 | 30 | 15 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 2125 | 2124-12-21T15:33:58.838Z | 15 | 30 | 15 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 2163 | 2162-12-21T21:03:25.552Z | 15 | 30 | 15 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 2182 | 2181-12-21T11:41:21.225Z | 15 | 29 | 14 / 1 | waning | N | N | N | N | 12 | none independent supplied |

| Comparator | Normal | Intercalary | Unavailable |
| --- | ---: | ---: | ---: |
| conjunction | 20 | 0 | 0 |
| angle | 20 | 0 | 0 |
| elapsed | 20 | 0 | 0 |
| sunset | 20 | 0 | 0 |
| anchor | 20 | 0 | 0 |
| supplied | 0 | 0 | 20 |

### Night 16 (20 cases)

| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1639 | 1638-12-21T16:05:01.631Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1658 | 1657-12-21T06:53:18.315Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1696 | 1695-12-21T12:18:04.608Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1715 | 1714-12-22T03:05:47.246Z | 16 | 29 | 14 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1726 | 1725-12-21T19:21:31.621Z | 16 | 29 | 14 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1764 | 1763-12-22T00:45:38.297Z | 16 | 29 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1821 | 1820-12-21T20:48:01.915Z | 16 | 29 | 14 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1840 | 1839-12-22T11:22:02.728Z | 16 | 29 | 14 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1859 | 1858-12-22T02:09:27.207Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1878 | 1877-12-21T16:50:37.374Z | 16 | 29 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1916 | 1915-12-22T22:15:47.133Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1935 | 1934-12-22T12:49:19.544Z | 16 | 29 | 14 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1973 | 1972-12-21T18:13:02.675Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1992 | 1991-12-22T08:53:55.389Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 2030 | 2029-12-21T14:14:16.296Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 2049 | 2048-12-21T05:01:55.665Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 2068 | 2067-12-21T19:43:13.020Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 2087 | 2086-12-21T10:22:27.998Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 2144 | 2143-12-22T06:21:22.452Z | 16 | 30 | 16 / 0 | waning | N | N | N | N | 12 | none independent supplied |
| 2155 | 2154-12-21T22:31:37.890Z | 16 | 29 | 14 / 2 | waning | N | N | N | N | 12 | none independent supplied |

| Comparator | Normal | Intercalary | Unavailable |
| --- | ---: | ---: | ---: |
| conjunction | 20 | 0 | 0 |
| angle | 20 | 0 | 0 |
| elapsed | 20 | 0 | 0 |
| sunset | 20 | 0 | 0 |
| anchor | 20 | 0 | 0 |
| supplied | 0 | 0 | 20 |

### Night 17 (20 cases)

| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1631 | 1630-12-21T17:47:49.001Z | 17 | 29 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1650 | 1649-12-21T08:23:54.489Z | 17 | 29 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1669 | 1668-12-20T23:12:43.140Z | 17 | 30 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1688 | 1687-12-21T13:54:33.375Z | 17 | 29 | 14 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 1707 | 1706-12-22T04:36:55.212Z | 17 | 29 | 14 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 1745 | 1744-12-21T09:57:43.606Z | 17 | 30 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1783 | 1782-12-21T15:22:38.326Z | 17 | 30 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1802 | 1801-12-22T06:01:49.393Z | 17 | 30 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1897 | 1896-12-21T07:29:32.509Z | 17 | 30 | 16 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1954 | 1953-12-22T03:31:51.701Z | 17 | 30 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1965 | 1964-12-21T19:49:50.259Z | 17 | 30 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 2003 | 2002-12-22T01:14:46.020Z | 17 | 30 | 15 / 2 | waning | N | N | N | I | 12 | user-supplied independent expectation |
| 2022 | 2021-12-21T15:59:17.980Z | 17 | 29 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 2060 | 2059-12-21T21:17:55.364Z | 17 | 29 | 14 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 2079 | 2078-12-21T11:57:49.963Z | 17 | 29 | 14 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 2098 | 2097-12-21T02:36:40.931Z | 17 | 29 | 14 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 2117 | 2116-12-21T17:14:04.498Z | 17 | 30 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 2136 | 2135-12-22T07:47:11.673Z | 17 | 29 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 2174 | 2173-12-21T13:10:01.963Z | 17 | 30 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 2193 | 2192-12-21T03:52:00.506Z | 17 | 29 | 14 / 3 | waning | N | N | N | N | 12 | none independent supplied |

| Comparator | Normal | Intercalary | Unavailable |
| --- | ---: | ---: | ---: |
| conjunction | 20 | 0 | 0 |
| angle | 20 | 0 | 0 |
| elapsed | 20 | 0 | 0 |
| sunset | 19 | 1 | 0 |
| anchor | 20 | 0 | 0 |
| supplied | 0 | 1 | 19 |

### Night 18 (18 cases)

| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1612 | 1611-12-22T03:05:45.029Z | 18 | 30 | 15 / 3 | waning | N | I | N | N | 12 | user-supplied independent expectation |
| 1718 | 1717-12-21T20:41:22.869Z | 18 | 30 | 15 / 3 | waning | I | I | I | I | 13 | none independent supplied |
| 1756 | 1755-12-22T02:05:39.240Z | 18 | 30 | 15 / 3 | waning | N | I | I | I | 12 | user-supplied independent expectation |
| 1775 | 1774-12-21T16:49:05.333Z | 18 | 29 | 14 / 4 | waning | N | I | N | I | 12 | none independent supplied |
| 1813 | 1812-12-21T22:16:15.243Z | 18 | 30 | 15 / 3 | waning | I | N | N | N | 13 | none independent supplied |
| 1832 | 1831-12-22T13:01:16.318Z | 18 | 30 | 15 / 3 | waning | I | N | N | N | 13 | none independent supplied |
| 1851 | 1850-12-22T03:37:23.642Z | 18 | 29 | 15 / 3 | waning | N | I | N | I | 12 | none independent supplied |
| 1870 | 1869-12-21T18:23:47.022Z | 18 | 30 | 15 / 3 | waning | N | I | N | I | 12 | none independent supplied |
| 1889 | 1888-12-21T09:03:19.186Z | 18 | 30 | 15 / 3 | waning | N | I | N | I | 12 | none independent supplied |
| 1908 | 1907-12-22T23:51:29.543Z | 18 | 30 | 15 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 1927 | 1926-12-22T14:33:40.703Z | 18 | 30 | 15 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 1946 | 1945-12-22T05:03:51.262Z | 18 | 30 | 15 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 1984 | 1983-12-22T10:30:14.679Z | 18 | 30 | 15 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 2041 | 2040-12-21T06:32:59.166Z | 18 | 30 | 15 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 2052 | 2051-12-21T22:33:46.166Z | 18 | 29 | 14 / 4 | waning | I | N | N | N | 13 | none independent supplied |
| 2071 | 2070-12-21T13:19:10.319Z | 18 | 29 | 14 / 4 | waning | I | I | I | I | 13 | none independent supplied |
| 2147 | 2146-12-21T23:55:44.833Z | 18 | 30 | 15 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 2166 | 2165-12-21T14:39:12.203Z | 18 | 29 | 14 / 4 | waning | I | N | N | N | 13 | none independent supplied |

| Comparator | Normal | Intercalary | Unavailable |
| --- | ---: | ---: | ---: |
| conjunction | 10 | 8 | 0 |
| angle | 12 | 6 | 0 |
| elapsed | 15 | 3 | 0 |
| sunset | 11 | 7 | 0 |
| anchor | 12 | 6 | 0 |
| supplied | 0 | 2 | 16 |

### Night 19 (23 cases)

| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1604 | 1603-12-22T04:14:17.526Z | 19 | 29 | 15 / 4 | waning | I | I | I | I | 13 | none independent supplied |
| 1623 | 1622-12-21T18:59:39.557Z | 19 | 30 | 15 / 4 | waning | N | I | I | I | 13 | none independent supplied |
| 1642 | 1641-12-21T09:46:47.136Z | 19 | 30 | 15 / 4 | waning | N | I | I | I | 12 | none independent supplied |
| 1661 | 1660-12-21T00:24:52.339Z | 19 | 30 | 15 / 4 | waning | I | N | N | N | 13 | none independent supplied |
| 1680 | 1679-12-21T15:12:42.327Z | 19 | 30 | 15 / 4 | waning | I | I | N | I | 13 | none independent supplied |
| 1699 | 1698-12-21T05:53:08.156Z | 19 | 30 | 15 / 4 | waning | I | I | N | I | 13 | none independent supplied |
| 1737 | 1736-12-21T11:28:31.851Z | 19 | 30 | 16 / 3 | waning | N | I | I | I | 13 | none independent supplied |
| 1794 | 1793-12-21T07:27:24.432Z | 19 | 30 | 15 / 4 | waning | N | I | N | I | 12 | none independent supplied |
| 1805 | 1804-12-21T23:23:55.293Z | 19 | 29 | 14 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1862 | 1861-12-21T19:33:49.436Z | 19 | 29 | 15 / 4 | waning | I | I | I | I | 13 | none independent supplied |
| 1900 | 1899-12-22T00:56:28.720Z | 19 | 29 | 14 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1919 | 1918-12-22T15:41:29.258Z | 19 | 29 | 14 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1938 | 1937-12-22T06:22:07.539Z | 19 | 29 | 14 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1957 | 1956-12-21T21:00:06.581Z | 19 | 30 | 15 / 4 | waning | I | I | I | I | 13 | none independent supplied |
| 1976 | 1975-12-22T11:45:43.913Z | 19 | 29 | 15 / 4 | waning | I | I | I | I | 13 | none independent supplied |
| 1995 | 1994-12-22T02:22:49.338Z | 19 | 29 | 15 / 4 | waning | I | I | I | I | 13 | none independent supplied |
| 2014 | 2013-12-21T17:11:11.672Z | 19 | 30 | 15 / 4 | waning | I | I | I | I | 13 | none independent supplied |
| 2033 | 2032-12-21T07:56:02.560Z | 19 | 29 | 14 / 5 | waning | I | I | N | I | 13 | prior project experiment |
| 2090 | 2089-12-21T03:51:51.060Z | 19 | 30 | 15 / 4 | waning | I | I | I | I | 13 | none independent supplied |
| 2109 | 2108-12-21T18:34:15.413Z | 19 | 30 | 16 / 3 | waning | N | I | I | I | 13 | none independent supplied |
| 2128 | 2127-12-22T09:19:55.919Z | 19 | 30 | 15 / 4 | waning | N | I | I | I | 12 | none independent supplied |
| 2185 | 2184-12-21T05:16:42.263Z | 19 | 30 | 15 / 4 | waning | I | I | N | I | 13 | none independent supplied |
| 2196 | 2195-12-21T21:10:50.161Z | 19 | 29 | 15 / 4 | waning | I | I | I | I | 13 | none independent supplied |

| Comparator | Normal | Intercalary | Unavailable |
| --- | ---: | ---: | ---: |
| conjunction | 1 | 22 | 0 |
| angle | 6 | 17 | 0 |
| elapsed | 6 | 17 | 0 |
| sunset | 1 | 22 | 0 |
| anchor | 3 | 20 | 0 |
| supplied | 0 | 1 | 22 |

### Night 20 (20 cases)

| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1615 | 1614-12-21T20:22:31.707Z | 20 | 29 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1653 | 1652-12-21T01:54:53.966Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1672 | 1671-12-21T16:35:34.764Z | 20 | 29 | 14 / 6 | waning | I | I | I | I | 13 | none independent supplied |
| 1691 | 1690-12-21T07:20:50.078Z | 20 | 29 | 14 / 6 | waning | I | I | I | I | 13 | none independent supplied |
| 1710 | 1709-12-21T21:55:31.877Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1729 | 1728-12-21T12:44:16.880Z | 20 | 29 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1748 | 1747-12-22T03:28:44.984Z | 20 | 29 | 14 / 6 | waning | I | I | I | I | 13 | none independent supplied |
| 1767 | 1766-12-21T18:04:17.160Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1786 | 1785-12-21T08:46:50.224Z | 20 | 29 | 14 / 6 | waning | I | I | I | I | 13 | none independent supplied |
| 1824 | 1823-12-22T14:11:01.548Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1843 | 1842-12-22T04:55:18.066Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1881 | 1880-12-21T10:18:35.549Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 1949 | 1948-12-21T22:33:35.513Z | 20 | 29 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 2044 | 2043-12-22T00:01:19.904Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 2063 | 2062-12-21T14:42:20.190Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 2101 | 2100-12-21T19:50:33.308Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 2120 | 2119-12-22T10:36:03.428Z | 20 | 29 | 14 / 6 | waning | I | I | I | I | 13 | none independent supplied |
| 2139 | 2138-12-22T01:16:02.951Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 2158 | 2157-12-21T15:55:12.321Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |
| 2177 | 2176-12-21T06:39:27.514Z | 20 | 30 | 15 / 5 | waning | I | I | I | I | 13 | none independent supplied |

| Comparator | Normal | Intercalary | Unavailable |
| --- | ---: | ---: | ---: |
| conjunction | 0 | 20 | 0 |
| angle | 0 | 20 | 0 |
| elapsed | 0 | 20 | 0 |
| sunset | 0 | 20 | 0 |
| anchor | 0 | 20 | 0 |
| supplied | 0 | 0 | 20 |

## 7. Supplied independent/prior intercalary examples

| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1612 | 1611-12-22T03:05:45.029Z | 18 | 30 | 15 / 3 | waning | N | I | N | N | 12 | user-supplied independent expectation |
| 1756 | 1755-12-22T02:05:39.240Z | 18 | 30 | 15 / 3 | waning | N | I | I | I | 12 | user-supplied independent expectation |
| 1966 | 1965-12-22T01:40:39.439Z | 28 | 30 | 15 / 13 | waning | N | I | I | I | 13 | user-supplied independent expectation |
| 2003 | 2002-12-22T01:14:46.020Z | 17 | 30 | 15 / 2 | waning | N | N | N | I | 12 | user-supplied independent expectation |
| 2015 | 2014-12-21T23:03:05.916Z | 30 | 30 | 15 / 15 | waning | N | I | I | I | 12 | user-supplied independent expectation |
| 2033 | 2032-12-21T07:56:02.560Z | 19 | 29 | 14 / 5 | waning | I | I | N | I | 13 | prior project experiment |

These six are SUPPLIED INDEPENDENT/PRIOR EXPECTATION: INTERCALARY, not labels inferred from algorithm agreement.2033 specifically is PRIOR PROJECT EXPECTATION, not external historical validation. Within N14-20, N14,15,16 preserve all six. N17 contradicts2003; N18 additionally contradicts1612 and1756; N19/20 additionally contradict2033.1966 and2015 remain intercalary throughout.

## 8-9. Normal-side repository evidence

- 2034: src/calendar/leap-year-experiment.js:141; assert.equal(year2034.proposedLeapYear, false). PRIOR PROJECT EXPECTATION; generated experiment, not externally independent validation. Solstice Night30, month length30.
- 2026: src/calendar/Calendar.test.js:383; TESTING.md:43; normal Germanic year regression explicitly asserts leapYear false; TESTING labels2026 normal. PRIOR REGRESSION EXPECTATION; preserves production convention, not externally independent validation. Solstice Night2, month length30.

Prior explicitly expected Normal cases at Night17+: 2034 (Night30). These are prior project/regression expectations, not independently sourced historical classifications. The2034 experiment assertion is a concrete prior expectation and is included here rather than silently discarded because its algorithm differs.

Search covered Calendar test suites, leap-year-experiment.js, TESTING.md, handoff documentation and existing audit data. Other false assertions concern mocked boundaries, visibility flags, or production outputs rather than independently supplied calendar classifications. Tests documenting production2026 normal and the explicit2034 experiment expectation are retained separately; no broad set of algorithm-generated normals is manufactured.

The current evidence constrains the intercalary side of the threshold but does not yet independently establish the upper limit of the Normal range. If prior regression expectations are treated as binding, any17+ counterexample listed above is a direct policy conflict requiring review; if external historical evidence is required, that evidence remains absent.

## 10-11. Focused supplied examples

| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 2003 | 2002-12-22T01:14:46.020Z | 17 | 30 | 15 / 2 | waning | N | N | N | I | 12 | user-supplied independent expectation |
| 1612 | 1611-12-22T03:05:45.029Z | 18 | 30 | 15 / 3 | waning | N | I | N | N | 12 | user-supplied independent expectation |
| 1756 | 1755-12-22T02:05:39.240Z | 18 | 30 | 15 / 3 | waning | N | I | I | I | 12 | user-supplied independent expectation |
| 2033 | 2032-12-21T07:56:02.560Z | 19 | 29 | 14 / 5 | waning | I | I | N | I | 13 | prior project experiment |

2003 solstice=2002-12-22T01:14:46.020Z; next conjunction=2003-01-02T20:22:49.466Z; offset=12. Its Night17 means N16=>I and N17=>N. This is why the supplied I expectation constrains N<=16.

| Year | N14 | N15 | N16 | N17 | N18 | N19 | N20 |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1612 | I | I | I | I | N | N | N |
| 1756 | I | I | I | I | N | N | N |
| 2033 | I | I | I | I | I | N | N |

## 12.29-night versus30-night behavior

| Night | Length | Cases | Conjunction N/I | Angle N/I | Elapsed N/I | Sunset N/I | Anchor12/13 |
| ---: | ---: | ---: | --- | --- | --- | --- | --- |
| 15 | 29 | 9 | 9/0 | 9/0 | 9/0 | 9/0 | 9/0 |
| 15 | 30 | 11 | 11/0 | 11/0 | 11/0 | 11/0 | 11/0 |
| 16 | 29 | 8 | 8/0 | 8/0 | 8/0 | 8/0 | 8/0 |
| 16 | 30 | 12 | 12/0 | 12/0 | 12/0 | 12/0 | 12/0 |
| 17 | 29 | 10 | 10/0 | 10/0 | 10/0 | 10/0 | 10/0 |
| 17 | 30 | 10 | 10/0 | 10/0 | 10/0 | 9/1 | 10/0 |
| 18 | 29 | 5 | 2/3 | 2/3 | 4/1 | 2/3 | 2/3 |
| 18 | 30 | 13 | 8/5 | 10/3 | 11/2 | 9/4 | 10/3 |
| 19 | 29 | 10 | 0/10 | 0/10 | 1/9 | 0/10 | 0/10 |
| 19 | 30 | 13 | 1/12 | 6/7 | 5/8 | 1/12 | 3/10 |

A fixed numbered-night threshold is identical operationally for both lengths, but comparator transitions can differ because the end of a29-night month is one boundary closer at the same night number. Zero-count cells supply no evidence. The separate counts above preserve that distinction.

## 13. Full-moon-relative behavior

Histogram night:delta-from-FM-night={"19:delta4":16,"15:delta0":13,"18:delta3":14,"17:delta2":13,"16:delta1":13,"15:delta-1":1,"17:delta3":6,"16:delta2":6,"15:delta1":6,"19:delta3":2,"18:delta4":4,"19:delta5":5,"17:delta1":1,"16:delta0":1}. Every Night15-19 row above includes its exact discrete difference. Night17+ is not identically at least two nights after the identifying FM night: a Night17 solstice paired with FM Night16 is only one night later, while FM Night14 makes it three. The fullMoonNight+1 formulation is available in the broad audit and is not substituted for the numbered-night hypothesis.

## 14. Remaining-night diagnostic

Remaining numbered nights AFTER the solstice-containing night =length-night; the current night is excluded. No fractional duration is implied. All case rows in JSON retain that exact field. The requested example remaining<=13 means Night16+ for29-night months, but Night17+ for30-night months; hence it cannot be identical to a fixed17+ threshold across both lengths.

Example remaining<=13 comparisons:{"conjunction":{"total":599,"agreements":547,"disagreements":52,"agreementPercentage":91.31886477462437,"disagreementYears":[1624,1631,1650,1661,1662,1669,1688,1700,1707,1715,1719,1726,1738,1745,1764,1783,1802,1813,1821,1832,1840,1863,1878,1897,1908,1920,1927,1935,1939,1946,1954,1965,1977,1984,2003,2022,2041,2052,2053,2060,2072,2079,2091,2098,2110,2117,2136,2147,2155,2166,2174,2193]},"angle":{"total":599,"agreements":525,"disagreements":74,"agreementPercentage":87.64607679465776,"disagreementYears":[1612,1623,1624,1631,1642,1643,1650,1669,1681,1688,1700,1707,1715,1719,1726,1737,1738,1745,1756,1757,1764,1775,1776,1783,1794,1795,1802,1814,1821,1833,1840,1851,1852,1863,1870,1871,1878,1889,1897,1908,1920,1927,1935,1939,1946,1954,1965,1966,1977,1984,2003,2015,2022,2034,2041,2053,2060,2072,2079,2091,2098,2109,2110,2117,2128,2129,2136,2147,2148,2155,2167,2174,2186,2193]},"elapsed":{"total":599,"agreements":537,"disagreements":62,"agreementPercentage":89.64941569282136,"disagreementYears":[1612,1624,1631,1650,1661,1662,1669,1680,1688,1699,1700,1707,1715,1719,1726,1738,1745,1764,1775,1783,1794,1802,1813,1821,1832,1840,1851,1863,1870,1878,1889,1897,1908,1920,1927,1935,1939,1946,1954,1965,1977,1984,2003,2022,2033,2041,2052,2053,2060,2072,2079,2091,2098,2110,2117,2136,2147,2155,2166,2174,2185,2193]},"sunset":{"total":598,"agreements":546,"disagreements":52,"agreementPercentage":91.30434782608695,"disagreementYears":[1612,1624,1631,1650,1661,1662,1669,1688,1700,1707,1715,1719,1726,1738,1745,1764,1783,1802,1813,1821,1832,1840,1863,1878,1897,1908,1920,1927,1935,1939,1946,1954,1965,1977,1984,2022,2041,2052,2053,2060,2072,2079,2091,2098,2110,2117,2136,2147,2155,2166,2174,2193]},"anchor":{"total":592,"agreements":530,"disagreements":62,"agreementPercentage":89.52702702702703,"disagreementYears":[1612,1624,1631,1642,1650,1669,1681,1688,1700,1707,1715,1719,1726,1738,1745,1756,1764,1775,1783,1794,1802,1814,1821,1833,1840,1851,1863,1870,1878,1889,1897,1908,1920,1927,1935,1939,1946,1954,1965,1977,1984,2003,2015,2022,2034,2041,2053,2060,2072,2079,2091,2098,2110,2117,2128,2136,2147,2155,2167,2174,2186,2193]},"supplied":{"total":6,"agreements":6,"disagreements":0,"agreementPercentage":100,"disagreementYears":[]}}. Separate29/30 comparisons are in JSON. No residual-night rule is selected or optimized.

## 15. Useful discriminator years for manual verification

| Following year | Solstice UTC | Night | Length | FM night / difference | Phase | Angle | Conjunction | Elapsed | Sunset | Anchors | Evidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 2003 | 2002-12-22T01:14:46.020Z | 17 | 30 | 15 / 2 | waning | N | N | N | I | 12 | user-supplied independent expectation |
| 2033 | 2032-12-21T07:56:02.560Z | 19 | 29 | 14 / 5 | waning | I | I | N | I | 13 | prior project experiment |
| 1965 | 1964-12-21T19:49:50.259Z | 17 | 30 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 1973 | 1972-12-21T18:13:02.675Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 1984 | 1983-12-22T10:30:14.679Z | 18 | 30 | 15 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 2022 | 2021-12-21T15:59:17.980Z | 17 | 29 | 15 / 2 | waning | N | N | N | N | 12 | none independent supplied |
| 2030 | 2029-12-21T14:14:16.296Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |
| 2041 | 2040-12-21T06:32:59.166Z | 18 | 30 | 15 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 1908 | 1907-12-22T23:51:29.543Z | 18 | 30 | 15 / 3 | waning | N | N | N | N | 12 | none independent supplied |
| 1916 | 1915-12-22T22:15:47.133Z | 16 | 30 | 15 / 1 | waning | N | N | N | N | 12 | none independent supplied |

- 2003: Night17; solstice distance to nearest containing/next darkness opening=3487261ms; existing supplied/prior intercalary expectation.
- 2033: Night19; solstice distance to nearest containing/next darkness opening=20600174ms; existing supplied/prior intercalary expectation.
- 1965: Night17; solstice distance to nearest containing/next darkness opening=22993995ms; modern date and comparator disagreement; independent classification not established.
- 1973: Night16; solstice distance to nearest containing/next darkness opening=28802785ms; modern date and comparator disagreement; independent classification not established.
- 1984: Night18; solstice distance to nearest containing/next darkness opening=29850798ms; modern date and comparator disagreement; independent classification not established.
- 2022: Night17; solstice distance to nearest containing/next darkness opening=36824874ms; modern date and comparator disagreement; independent classification not established.
- 2030: Night16; solstice distance to nearest containing/next darkness opening=43128048ms; modern date and comparator disagreement; independent classification not established.
- 2041: Night18; solstice distance to nearest containing/next darkness opening=15616759ms; modern date and comparator disagreement; independent classification not established.
- 1908: Night18; solstice distance to nearest containing/next darkness opening=8496235ms; modern date and comparator disagreement; independent classification not established.
- 1916: Night16; solstice distance to nearest containing/next darkness opening=14239519ms; modern date and comparator disagreement; independent classification not established.

Night16 distinguishes normal-through15 from16; Night17 distinguishes16 from17; Night18 distinguishes17 from18; Night19 distinguishes18 from19. Modern dates and available boundary margins make these useful review candidates, not independently validated examples. Forward sequence construction is deterministic from its accepted seed; historical observational accuracy and backward uniqueness are not thereby established.

## 16-17. Assessment and needed evidence

The16/17 hypothesis is compatible with all six supplied intercalary examples. Comparator distributions and any prior-normal counterexamples above must be assessed separately; numerical disagreement does not itself establish historical error. No independent normal/intercalary discontinuity at16/17 is established by the current positive-only supplied examples. To distinguish15/16 from16/17, obtain an independently Normal Night16 case; to constrain the other side, independently confirm a Night17 intercalary case such as the supplied2003 expectation and document its basis. Independently Normal17+ evidence would contradict the proposed rule directly. Resolve the status of prior2034 normal before adopting any policy.

## 18. Reproduction and checks

`node scripts/audit-solstice-night-threshold.mjs`. Assertions reproduce all N14-20 broad comparison counts, six supplied night values, disagreement-list size, and unchanged source/accepted-CSV hashes. Existing audit calculations are reused, not regenerated. JSON contains all Night15-20 cases, every disagreement, threshold comparison lists, length splits, evidence provenance and candidate boundary margins. No production behavior or previous report is changed.
