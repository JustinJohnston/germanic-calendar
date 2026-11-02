# Solstice position in the experimental lunar month: intercalation audit

Production behavior and previous audits are unchanged. This is the requested calendar-native diagnostic, with a material naming limitation: the accepted experimental engine establishes an UNNAMED continuous sequence. It does not assign Ereryule or other month names independently. Therefore it cannot establish that every solstice is in Ereryule, or identify a verified differently named exception. All599 month names are unresolved; none is silently forced to Ereryule. The prior1966/2033 Ereryule labels identified months relative to production Afteryule, which this request explicitly forbids using to reconstruct Ereryule. Their numerical placements remain independently reproducible.

## Scope and method

This report audits winter solstices1601-2199 (following years1602-2200). This is distinct from the earlier following-year1601-2199 range. The accepted CSV begins January1601, so solstice1600 lacks an established forward-sequence month. For solstice2199 the CSV ends too early; 1 month was extended continuously from its last end/k using the accepted forward engine, without reseeding or modifying the saved sequence. Following-year2200 lacks prior comparison data; primary placement remains available.

Actual half-open month/night containment is used. Each containing month is rebuilt by buildLunarMonth at its accepted start/k and checked for exact end and length agreement; getLunarNightNumber assigns the solstice and identifying Full Moon. No nearest-boundary experiment, old anchor selection, phase threshold, or prior leap output selects the month. Comparison columns are attached afterward. Full engine timestamps and month starts/ends are in JSON.

## Raw distribution (actual unnamed solstice-containing months)

| Night | Count | Following years | Anchor12/13/invalid | Night N/I | Elapsed N/I | Angle N/I | Waxing/waning | Full-region count |
| ---: | ---: | --- | --- | --- | --- | --- | --- | ---: |
| 1 | 20 | 1605, 1616, 1662, 1673, 1730, 1768, 1787, 1806, 1825, 1844, 1882, 1901, 1912, 1958, 1996, 2064, 2102, 2121, 2159, 2178 | 20/0/0 | 19/1 | 19/1 | 20/0 | 19/1 | 0 |
| 2 | 20 | 1635, 1654, 1692, 1711, 1749, 1760, 1779, 1817, 1874, 1893, 1931, 1969, 1988, 2007, 2026, 2045, 2083, 2140, 2151, 2197 | 19/0/1 | 20/0 | 20/0 | 20/0 | 20/0 | 0 |
| 3 | 21 | 1627, 1646, 1665, 1684, 1703, 1722, 1741, 1798, 1836, 1855, 1904, 1950, 1961, 1999, 2018, 2056, 2075, 2113, 2132, 2170, 2189 | 21/0/0 | 21/0 | 21/0 | 21/0 | 21/0 | 0 |
| 4 | 19 | 1608, 1657, 1714, 1771, 1809, 1828, 1866, 1885, 1923, 1942, 1980, 2037, 2048, 2094, 2105, 2124, 2143, 2162, 2200 | 18/0/1 | 19/0 | 19/0 | 19/0 | 19/0 | 0 |
| 5 | 21 | 1619, 1638, 1676, 1695, 1733, 1752, 1790, 1801, 1847, 1858, 1877, 1896, 1915, 1953, 1972, 1991, 2010, 2029, 2067, 2086, 2181 | 21/0/0 | 21/0 | 21/0 | 21/0 | 21/0 | 0 |
| 6 | 21 | 1611, 1630, 1668, 1706, 1725, 1744, 1763, 1782, 1820, 1839, 1850, 1934, 2002, 2040, 2059, 2097, 2116, 2135, 2154, 2173, 2192 | 21/0/0 | 21/0 | 21/0 | 21/0 | 21/0 | 0 |
| 7 | 19 | 1649, 1687, 1698, 1717, 1755, 1793, 1812, 1831, 1869, 1907, 1926, 1945, 1964, 1983, 2021, 2078, 2089, 2146, 2184 | 19/0/0 | 19/0 | 19/0 | 19/0 | 19/0 | 0 |
| 8 | 23 | 1603, 1622, 1641, 1660, 1679, 1736, 1774, 1842, 1888, 1899, 1937, 1956, 1975, 1994, 2013, 2032, 2051, 2070, 2108, 2127, 2165, 2176, 2195 | 22/0/1 | 23/0 | 23/0 | 23/0 | 23/0 | 0 |
| 9 | 20 | 1652, 1690, 1709, 1728, 1747, 1766, 1804, 1823, 1861, 1880, 1918, 1929, 1986, 2043, 2062, 2081, 2100, 2119, 2138, 2157 | 19/0/1 | 20/0 | 20/0 | 20/0 | 20/0 | 0 |
| 10 | 16 | 1614, 1633, 1671, 1739, 1785, 1796, 1815, 1834, 1853, 1891, 1910, 1948, 1967, 2005, 2024, 2187 | 16/0/0 | 16/0 | 16/0 | 16/0 | 16/0 | 0 |
| 11 | 22 | 1606, 1644, 1663, 1682, 1701, 1720, 1758, 1777, 1788, 1826, 1872, 1940, 1978, 1997, 2035, 2054, 2073, 2092, 2111, 2130, 2149, 2168 | 22/0/0 | 22/0 | 22/0 | 22/0 | 22/0 | 0 |
| 12 | 24 | 1625, 1636, 1655, 1693, 1712, 1731, 1750, 1769, 1807, 1845, 1864, 1883, 1902, 1921, 1959, 2016, 2027, 2065, 2084, 2122, 2141, 2160, 2179, 2198 | 24/0/0 | 24/0 | 24/0 | 24/0 | 24/0 | 0 |
| 13 | 17 | 1617, 1674, 1780, 1837, 1875, 1894, 1913, 1932, 1951, 1970, 1989, 2008, 2046, 2103, 2114, 2133, 2171 | 17/0/0 | 17/0 | 17/0 | 17/0 | 17/0 | 10 |
| 14 | 21 | 1628, 1647, 1685, 1704, 1723, 1742, 1761, 1799, 1818, 1856, 1867, 1924, 1981, 2000, 2019, 2038, 2057, 2076, 2095, 2152, 2190 | 21/0/0 | 21/0 | 21/0 | 21/0 | 20/1 | 21 |
| 15 | 20 | 1609, 1620, 1666, 1677, 1734, 1753, 1772, 1791, 1810, 1829, 1848, 1886, 1905, 1943, 1962, 2011, 2106, 2125, 2163, 2182 | 20/0/0 | 20/0 | 20/0 | 20/0 | 5/15 | 20 |
| 16 | 20 | 1639, 1658, 1696, 1715, 1726, 1764, 1821, 1840, 1859, 1878, 1916, 1935, 1973, 1992, 2030, 2049, 2068, 2087, 2144, 2155 | 20/0/0 | 20/0 | 20/0 | 20/0 | 0/20 | 17 |
| 17 | 20 | 1631, 1650, 1669, 1688, 1707, 1745, 1783, 1802, 1897, 1954, 1965, 2003, 2022, 2060, 2079, 2098, 2117, 2136, 2174, 2193 | 20/0/0 | 20/0 | 20/0 | 20/0 | 0/20 | 4 |
| 18 | 18 | 1612, 1718, 1756, 1775, 1813, 1832, 1851, 1870, 1889, 1908, 1927, 1946, 1984, 2041, 2052, 2071, 2147, 2166 | 12/6/0 | 10/8 | 15/3 | 12/6 | 0/18 | 0 |
| 19 | 23 | 1604, 1623, 1642, 1661, 1680, 1699, 1737, 1794, 1805, 1862, 1900, 1919, 1938, 1957, 1976, 1995, 2014, 2033, 2090, 2109, 2128, 2185, 2196 | 3/20/0 | 1/22 | 6/17 | 6/17 | 0/23 | 0 |
| 20 | 20 | 1615, 1653, 1672, 1691, 1710, 1729, 1748, 1767, 1786, 1824, 1843, 1881, 1949, 2044, 2063, 2101, 2120, 2139, 2158, 2177 | 0/20/0 | 0/20 | 0/20 | 0/20 | 0/20 | 0 |
| 21 | 20 | 1634, 1664, 1702, 1759, 1778, 1797, 1816, 1854, 1873, 1911, 1930, 1968, 1987, 2006, 2025, 2036, 2082, 2093, 2150, 2188 | 0/19/1 | 0/20 | 0/20 | 0/20 | 0/20 | 0 |
| 22 | 18 | 1607, 1626, 1645, 1683, 1721, 1740, 1835, 1892, 1903, 1941, 1960, 1998, 2017, 2055, 2074, 2112, 2131, 2169 | 0/18/0 | 0/18 | 0/18 | 0/18 | 0/18 | 0 |
| 23 | 24 | 1656, 1694, 1713, 1751, 1770, 1789, 1808, 1827, 1846, 1865, 1884, 1922, 1933, 1979, 1990, 2009, 2047, 2085, 2104, 2123, 2142, 2161, 2180, 2199 | 0/24/0 | 0/24 | 0/24 | 0/24 | 0/24 | 0 |
| 24 | 18 | 1618, 1637, 1675, 1732, 1743, 1762, 1800, 1838, 1857, 1876, 1895, 1914, 1952, 1971, 2028, 2066, 2134, 2172 | 0/18/0 | 0/18 | 0/18 | 0/18 | 0/18 | 0 |
| 25 | 18 | 1610, 1629, 1648, 1667, 1686, 1705, 1724, 1781, 1819, 1982, 2001, 2039, 2058, 2077, 2096, 2115, 2153, 2191 | 0/18/0 | 0/18 | 0/18 | 0/18 | 0/18 | 0 |
| 26 | 24 | 1602, 1640, 1697, 1716, 1735, 1754, 1792, 1811, 1830, 1849, 1868, 1887, 1906, 1925, 1944, 1963, 1974, 2020, 2031, 2069, 2088, 2126, 2145, 2183 | 0/23/1 | 0/24 | 0/24 | 0/24 | 0/24 | 0 |
| 27 | 18 | 1621, 1659, 1678, 1727, 1773, 1841, 1860, 1879, 1898, 1936, 1955, 1993, 2012, 2050, 2080, 2107, 2118, 2164 | 0/18/0 | 0/18 | 0/18 | 0/18 | 0/18 | 0 |
| 28 | 23 | 1632, 1651, 1689, 1708, 1746, 1765, 1784, 1803, 1822, 1871, 1917, 1928, 1947, 1966, 1985, 2023, 2042, 2061, 2099, 2137, 2156, 2175, 2194 | 0/22/1 | 0/23 | 0/23 | 2/21 | 0/23 | 0 |
| 29 | 17 | 1613, 1624, 1670, 1681, 1738, 1776, 1795, 1814, 1833, 1852, 1890, 1909, 2004, 2072, 2110, 2167, 2186 | 9/8/0 | 4/13 | 4/13 | 12/5 | 4/13 | 0 |
| 30 | 14 | 1643, 1700, 1719, 1757, 1863, 1920, 1939, 1977, 2015, 2034, 2053, 2091, 2129, 2148 | 10/4/0 | 8/6 | 8/6 | 14/0 | 8/6 | 0 |

## Every case on Nights13-20

### Night 13

| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |
| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1617 | 1616-12-21T08:04:27.036Z | -4738 | 13 | 29 | 14 | 12 | normal | normal | not supplied |
| 1674 | 1673-12-21T04:01:50.287Z | -4033 | 13 | 30 | 15 | 12 | normal | normal | not supplied |
| 1780 | 1779-12-21T21:58:57.102Z | -2722 | 13 | 30 | 15 | 12 | normal | normal | not supplied |
| 1837 | 1836-12-21T18:02:21.955Z | -2017 | 13 | 29 | 14 | 12 | normal | normal | not supplied |
| 1875 | 1874-12-21T23:22:14.599Z | -1547 | 13 | 30 | 15 | 12 | normal | normal | not supplied |
| 1894 | 1893-12-21T14:07:34.523Z | -1312 | 13 | 30 | 15 | 12 | normal | normal | not supplied |
| 1913 | 1912-12-22T04:44:59.855Z | -1077 | 13 | 29 | 15 | 12 | normal | normal | not supplied |
| 1932 | 1931-12-22T19:29:41.462Z | -842 | 13 | 30 | 15 | 12 | normal | normal | not supplied |
| 1951 | 1950-12-22T10:13:11.995Z | -607 | 13 | 29 | 15 | 12 | normal | normal | not supplied |
| 1970 | 1969-12-22T00:44:01.732Z | -372 | 13 | 30 | 15 | 12 | normal | normal | not supplied |
| 1989 | 1988-12-21T15:28:13.959Z | -137 | 13 | 30 | 15 | 12 | normal | normal | not supplied |
| 2008 | 2007-12-22T06:07:45.405Z | 98 | 13 | 29 | 14 | 12 | normal | normal | not supplied |
| 2046 | 2045-12-21T11:34:40.414Z | 568 | 13 | 30 | 15 | 12 | normal | normal | not supplied |
| 2103 | 2102-12-22T07:32:28.939Z | 1273 | 13 | 30 | 15 | 12 | normal | normal | not supplied |
| 2114 | 2113-12-21T23:46:14.785Z | 1409 | 13 | 29 | 14 | 12 | normal | normal | not supplied |
| 2133 | 2132-12-21T14:25:18.567Z | 1644 | 13 | 29 | 14 | 12 | normal | normal | not supplied |
| 2171 | 2170-12-21T19:42:57.860Z | 2114 | 13 | 29 | 15 | 12 | normal | normal | not supplied |

### Night 14

| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |
| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1628 | 1627-12-22T00:14:44.319Z | -4602 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 1647 | 1646-12-21T14:57:47.349Z | -4367 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 1685 | 1684-12-20T20:22:28.591Z | -3897 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 1704 | 1703-12-22T11:09:56.131Z | -3662 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 1723 | 1722-12-22T01:49:47.058Z | -3427 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 1742 | 1741-12-21T16:35:07.292Z | -3192 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 1761 | 1760-12-21T07:21:42.599Z | -2957 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 1799 | 1798-12-21T12:41:04.062Z | -2487 | 14 | 30 | 16 | 12 | normal | normal | not supplied |
| 1818 | 1817-12-22T03:16:33.456Z | -2252 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 1856 | 1855-12-22T08:47:02.802Z | -1782 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 1867 | 1866-12-22T00:49:17.013Z | -1646 | 14 | 29 | 14 | 12 | normal | normal | not supplied |
| 1924 | 1923-12-22T20:53:34.705Z | -941 | 14 | 29 | 15 | 12 | normal | normal | not supplied |
| 1981 | 1980-12-21T16:56:13.657Z | -236 | 14 | 29 | 14 | 12 | normal | normal | not supplied |
| 2000 | 1999-12-22T07:44:14.941Z | -1 | 14 | 29 | 14 | 12 | normal | normal | not supplied |
| 2019 | 2018-12-21T22:22:11.945Z | 234 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 2038 | 2037-12-21T13:07:36.468Z | 469 | 14 | 29 | 15 | 12 | normal | normal | not supplied |
| 2057 | 2056-12-21T03:51:09.197Z | 704 | 14 | 29 | 14 | 12 | normal | normal | not supplied |
| 2076 | 2075-12-21T18:26:48.851Z | 939 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 2095 | 2094-12-21T09:12:52.230Z | 1174 | 14 | 29 | 14 | 12 | normal | normal | not supplied |
| 2152 | 2151-12-22T05:08:24.194Z | 1879 | 14 | 30 | 15 | 12 | normal | normal | not supplied |
| 2190 | 2189-12-21T10:27:22.605Z | 2349 | 14 | 30 | 15 | 12 | normal | normal | not supplied |

### Night 15

| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |
| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1609 | 1608-12-21T09:39:01.735Z | -4837 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 1620 | 1619-12-22T01:30:58.788Z | -4701 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 1666 | 1665-12-21T05:44:43.209Z | -4132 | 15 | 30 | 16 | 12 | normal | normal | not supplied |
| 1677 | 1676-12-20T21:37:48.065Z | -3996 | 15 | 29 | 15 | 12 | normal | normal | not supplied |
| 1734 | 1733-12-21T17:43:21.504Z | -3291 | 15 | 29 | 14 | 12 | normal | normal | not supplied |
| 1753 | 1752-12-21T08:32:28.079Z | -3056 | 15 | 29 | 14 | 12 | normal | normal | not supplied |
| 1772 | 1771-12-21T23:17:50.543Z | -2821 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 1791 | 1790-12-21T13:52:52.165Z | -2586 | 15 | 29 | 15 | 12 | normal | normal | not supplied |
| 1810 | 1809-12-22T04:37:55.059Z | -2351 | 15 | 29 | 14 | 12 | normal | normal | not supplied |
| 1829 | 1828-12-21T19:18:06.410Z | -2116 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 1848 | 1847-12-22T10:04:53.199Z | -1881 | 15 | 29 | 14 | 12 | normal | normal | not supplied |
| 1886 | 1885-12-21T15:27:56.305Z | -1411 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 1905 | 1904-12-22T06:13:57.292Z | -1176 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 1943 | 1942-12-22T11:39:27.038Z | -706 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 1962 | 1961-12-22T02:19:40.489Z | -471 | 15 | 29 | 14 | 12 | normal | normal | not supplied |
| 2011 | 2010-12-21T23:38:26.473Z | 135 | 15 | 29 | 15 | 12 | normal | normal | not supplied |
| 2106 | 2105-12-22T01:03:26.746Z | 1310 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 2125 | 2124-12-21T15:33:58.838Z | 1545 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 2163 | 2162-12-21T21:03:25.552Z | 2015 | 15 | 30 | 15 | 12 | normal | normal | not supplied |
| 2182 | 2181-12-21T11:41:21.225Z | 2250 | 15 | 29 | 14 | 12 | normal | normal | not supplied |

### Night 16

| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |
| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1639 | 1638-12-21T16:05:01.631Z | -4466 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 1658 | 1657-12-21T06:53:18.315Z | -4231 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 1696 | 1695-12-21T12:18:04.608Z | -3761 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 1715 | 1714-12-22T03:05:47.246Z | -3526 | 16 | 29 | 14 | 12 | normal | normal | not supplied |
| 1726 | 1725-12-21T19:21:31.621Z | -3390 | 16 | 29 | 14 | 12 | normal | normal | not supplied |
| 1764 | 1763-12-22T00:45:38.297Z | -2920 | 16 | 29 | 15 | 12 | normal | normal | not supplied |
| 1821 | 1820-12-21T20:48:01.915Z | -2215 | 16 | 29 | 14 | 12 | normal | normal | not supplied |
| 1840 | 1839-12-22T11:22:02.728Z | -1980 | 16 | 29 | 14 | 12 | normal | normal | not supplied |
| 1859 | 1858-12-22T02:09:27.207Z | -1745 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 1878 | 1877-12-21T16:50:37.374Z | -1510 | 16 | 29 | 15 | 12 | normal | normal | not supplied |
| 1916 | 1915-12-22T22:15:47.133Z | -1040 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 1935 | 1934-12-22T12:49:19.544Z | -805 | 16 | 29 | 14 | 12 | normal | normal | not supplied |
| 1973 | 1972-12-21T18:13:02.675Z | -335 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 1992 | 1991-12-22T08:53:55.389Z | -100 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 2030 | 2029-12-21T14:14:16.296Z | 370 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 2049 | 2048-12-21T05:01:55.665Z | 605 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 2068 | 2067-12-21T19:43:13.020Z | 840 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 2087 | 2086-12-21T10:22:27.998Z | 1075 | 16 | 30 | 15 | 12 | normal | normal | not supplied |
| 2144 | 2143-12-22T06:21:22.452Z | 1780 | 16 | 30 | 16 | 12 | normal | normal | not supplied |
| 2155 | 2154-12-21T22:31:37.890Z | 1916 | 16 | 29 | 14 | 12 | normal | normal | not supplied |

### Night 17

| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |
| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1631 | 1630-12-21T17:47:49.001Z | -4565 | 17 | 29 | 15 | 12 | normal | normal | not supplied |
| 1650 | 1649-12-21T08:23:54.489Z | -4330 | 17 | 29 | 15 | 12 | normal | normal | not supplied |
| 1669 | 1668-12-20T23:12:43.140Z | -4095 | 17 | 30 | 15 | 12 | normal | normal | not supplied |
| 1688 | 1687-12-21T13:54:33.375Z | -3860 | 17 | 29 | 14 | 12 | normal | normal | not supplied |
| 1707 | 1706-12-22T04:36:55.212Z | -3625 | 17 | 29 | 14 | 12 | normal | normal | not supplied |
| 1745 | 1744-12-21T09:57:43.606Z | -3155 | 17 | 30 | 15 | 12 | normal | normal | not supplied |
| 1783 | 1782-12-21T15:22:38.326Z | -2685 | 17 | 30 | 15 | 12 | normal | normal | not supplied |
| 1802 | 1801-12-22T06:01:49.393Z | -2450 | 17 | 30 | 15 | 12 | normal | normal | not supplied |
| 1897 | 1896-12-21T07:29:32.509Z | -1275 | 17 | 30 | 16 | 12 | normal | normal | not supplied |
| 1954 | 1953-12-22T03:31:51.701Z | -570 | 17 | 30 | 15 | 12 | normal | normal | not supplied |
| 1965 | 1964-12-21T19:49:50.259Z | -434 | 17 | 30 | 15 | 12 | normal | normal | not supplied |
| 2003 | 2002-12-22T01:14:46.020Z | 36 | 17 | 30 | 15 | 12 | normal | normal | intercalary; user-supplied independent expectation |
| 2022 | 2021-12-21T15:59:17.980Z | 271 | 17 | 29 | 15 | 12 | normal | normal | not supplied |
| 2060 | 2059-12-21T21:17:55.364Z | 741 | 17 | 29 | 14 | 12 | normal | normal | not supplied |
| 2079 | 2078-12-21T11:57:49.963Z | 976 | 17 | 29 | 14 | 12 | normal | normal | not supplied |
| 2098 | 2097-12-21T02:36:40.931Z | 1211 | 17 | 29 | 14 | 12 | normal | normal | not supplied |
| 2117 | 2116-12-21T17:14:04.498Z | 1446 | 17 | 30 | 15 | 12 | normal | normal | not supplied |
| 2136 | 2135-12-22T07:47:11.673Z | 1681 | 17 | 29 | 15 | 12 | normal | normal | not supplied |
| 2174 | 2173-12-21T13:10:01.963Z | 2151 | 17 | 30 | 15 | 12 | normal | normal | not supplied |
| 2193 | 2192-12-21T03:52:00.506Z | 2386 | 17 | 29 | 14 | 12 | normal | normal | not supplied |

### Night 18

| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |
| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1612 | 1611-12-22T03:05:45.029Z | -4800 | 18 | 30 | 15 | 12 | intercalary | normal | intercalary; user-supplied independent expectation |
| 1718 | 1717-12-21T20:41:22.869Z | -3489 | 18 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1756 | 1755-12-22T02:05:39.240Z | -3019 | 18 | 30 | 15 | 12 | intercalary | normal | intercalary; user-supplied independent expectation |
| 1775 | 1774-12-21T16:49:05.333Z | -2784 | 18 | 29 | 14 | 12 | intercalary | normal | not supplied |
| 1813 | 1812-12-21T22:16:15.243Z | -2314 | 18 | 30 | 15 | 13 | normal | intercalary | not supplied |
| 1832 | 1831-12-22T13:01:16.318Z | -2079 | 18 | 30 | 15 | 13 | normal | intercalary | not supplied |
| 1851 | 1850-12-22T03:37:23.642Z | -1844 | 18 | 29 | 15 | 12 | intercalary | normal | not supplied |
| 1870 | 1869-12-21T18:23:47.022Z | -1609 | 18 | 30 | 15 | 12 | intercalary | normal | not supplied |
| 1889 | 1888-12-21T09:03:19.186Z | -1374 | 18 | 30 | 15 | 12 | intercalary | normal | not supplied |
| 1908 | 1907-12-22T23:51:29.543Z | -1139 | 18 | 30 | 15 | 12 | normal | normal | not supplied |
| 1927 | 1926-12-22T14:33:40.703Z | -904 | 18 | 30 | 15 | 12 | normal | normal | not supplied |
| 1946 | 1945-12-22T05:03:51.262Z | -669 | 18 | 30 | 15 | 12 | normal | normal | not supplied |
| 1984 | 1983-12-22T10:30:14.679Z | -199 | 18 | 30 | 15 | 12 | normal | normal | not supplied |
| 2041 | 2040-12-21T06:32:59.166Z | 506 | 18 | 30 | 15 | 12 | normal | normal | not supplied |
| 2052 | 2051-12-21T22:33:46.166Z | 642 | 18 | 29 | 14 | 13 | normal | intercalary | not supplied |
| 2071 | 2070-12-21T13:19:10.319Z | 877 | 18 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 2147 | 2146-12-21T23:55:44.833Z | 1817 | 18 | 30 | 15 | 12 | normal | normal | not supplied |
| 2166 | 2165-12-21T14:39:12.203Z | 2052 | 18 | 29 | 14 | 13 | normal | intercalary | not supplied |

### Night 19

| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |
| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1604 | 1603-12-22T04:14:17.526Z | -4899 | 19 | 29 | 15 | 13 | intercalary | intercalary | not supplied |
| 1623 | 1622-12-21T18:59:39.557Z | -4664 | 19 | 30 | 15 | 13 | intercalary | normal | not supplied |
| 1642 | 1641-12-21T09:46:47.136Z | -4429 | 19 | 30 | 15 | 12 | intercalary | normal | not supplied |
| 1661 | 1660-12-21T00:24:52.339Z | -4194 | 19 | 30 | 15 | 13 | normal | intercalary | not supplied |
| 1680 | 1679-12-21T15:12:42.327Z | -3959 | 19 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1699 | 1698-12-21T05:53:08.156Z | -3724 | 19 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1737 | 1736-12-21T11:28:31.851Z | -3254 | 19 | 30 | 16 | 13 | intercalary | normal | not supplied |
| 1794 | 1793-12-21T07:27:24.432Z | -2549 | 19 | 30 | 15 | 12 | intercalary | normal | not supplied |
| 1805 | 1804-12-21T23:23:55.293Z | -2413 | 19 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 1862 | 1861-12-21T19:33:49.436Z | -1708 | 19 | 29 | 15 | 13 | intercalary | intercalary | not supplied |
| 1900 | 1899-12-22T00:56:28.720Z | -1238 | 19 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 1919 | 1918-12-22T15:41:29.258Z | -1003 | 19 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 1938 | 1937-12-22T06:22:07.539Z | -768 | 19 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 1957 | 1956-12-21T21:00:06.581Z | -533 | 19 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1976 | 1975-12-22T11:45:43.913Z | -298 | 19 | 29 | 15 | 13 | intercalary | intercalary | not supplied |
| 1995 | 1994-12-22T02:22:49.338Z | -63 | 19 | 29 | 15 | 13 | intercalary | intercalary | not supplied |
| 2014 | 2013-12-21T17:11:11.672Z | 172 | 19 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 2033 | 2032-12-21T07:56:02.560Z | 407 | 19 | 29 | 14 | 13 | intercalary | intercalary | intercalary; prior project experiment |
| 2090 | 2089-12-21T03:51:51.060Z | 1112 | 19 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 2109 | 2108-12-21T18:34:15.413Z | 1347 | 19 | 30 | 16 | 13 | intercalary | normal | not supplied |
| 2128 | 2127-12-22T09:19:55.919Z | 1582 | 19 | 30 | 15 | 12 | intercalary | normal | not supplied |
| 2185 | 2184-12-21T05:16:42.263Z | 2287 | 19 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 2196 | 2195-12-21T21:10:50.161Z | 2423 | 19 | 29 | 15 | 13 | intercalary | intercalary | not supplied |

### Night 20

| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |
| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1615 | 1614-12-21T20:22:31.707Z | -4763 | 20 | 29 | 15 | 13 | intercalary | intercalary | not supplied |
| 1653 | 1652-12-21T01:54:53.966Z | -4293 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1672 | 1671-12-21T16:35:34.764Z | -4058 | 20 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 1691 | 1690-12-21T07:20:50.078Z | -3823 | 20 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 1710 | 1709-12-21T21:55:31.877Z | -3588 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1729 | 1728-12-21T12:44:16.880Z | -3353 | 20 | 29 | 15 | 13 | intercalary | intercalary | not supplied |
| 1748 | 1747-12-22T03:28:44.984Z | -3118 | 20 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 1767 | 1766-12-21T18:04:17.160Z | -2883 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1786 | 1785-12-21T08:46:50.224Z | -2648 | 20 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 1824 | 1823-12-22T14:11:01.548Z | -2178 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1843 | 1842-12-22T04:55:18.066Z | -1943 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1881 | 1880-12-21T10:18:35.549Z | -1473 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1949 | 1948-12-21T22:33:35.513Z | -632 | 20 | 29 | 15 | 13 | intercalary | intercalary | not supplied |
| 2044 | 2043-12-22T00:01:19.904Z | 543 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 2063 | 2062-12-21T14:42:20.190Z | 778 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 2101 | 2100-12-21T19:50:33.308Z | 1248 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 2120 | 2119-12-22T10:36:03.428Z | 1483 | 20 | 29 | 14 | 13 | intercalary | intercalary | not supplied |
| 2139 | 2138-12-22T01:16:02.951Z | 1718 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 2158 | 2157-12-21T15:55:12.321Z | 1953 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 2177 | 2176-12-21T06:39:27.514Z | 2188 | 20 | 30 | 15 | 13 | intercalary | intercalary | not supplied |

## Important years and independent/prior expectations

| Following year | Solstice UTC | Month k (name unassigned) | Night | Length | FM night | Anchor months | Night rule | Angle | Expectation |
| ---: | --- | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| 1612 | 1611-12-22T03:05:45.029Z | -4800 | 18 | 30 | 15 | 12 | intercalary | normal | intercalary; user-supplied independent expectation |
| 1623 | 1622-12-21T18:59:39.557Z | -4664 | 19 | 30 | 15 | 13 | intercalary | normal | not supplied |
| 1680 | 1679-12-21T15:12:42.327Z | -3959 | 19 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1699 | 1698-12-21T05:53:08.156Z | -3724 | 19 | 30 | 15 | 13 | intercalary | intercalary | not supplied |
| 1737 | 1736-12-21T11:28:31.851Z | -3254 | 19 | 30 | 16 | 13 | intercalary | normal | not supplied |
| 1756 | 1755-12-22T02:05:39.240Z | -3019 | 18 | 30 | 15 | 12 | intercalary | normal | intercalary; user-supplied independent expectation |
| 1775 | 1774-12-21T16:49:05.333Z | -2784 | 18 | 29 | 14 | 12 | intercalary | normal | not supplied |
| 1794 | 1793-12-21T07:27:24.432Z | -2549 | 19 | 30 | 15 | 12 | intercalary | normal | not supplied |
| 1851 | 1850-12-22T03:37:23.642Z | -1844 | 18 | 29 | 15 | 12 | intercalary | normal | not supplied |
| 1870 | 1869-12-21T18:23:47.022Z | -1609 | 18 | 30 | 15 | 12 | intercalary | normal | not supplied |
| 1889 | 1888-12-21T09:03:19.186Z | -1374 | 18 | 30 | 15 | 12 | intercalary | normal | not supplied |
| 1966 | 1965-12-22T01:40:39.439Z | -422 | 28 | 30 | 15 | 13 | intercalary | normal | intercalary; user-supplied independent expectation |
| 2003 | 2002-12-22T01:14:46.020Z | 36 | 17 | 30 | 15 | 12 | normal | normal | intercalary; user-supplied independent expectation |
| 2015 | 2014-12-21T23:03:05.916Z | 184 | 30 | 30 | 15 | 12 | intercalary | normal | intercalary; user-supplied independent expectation |
| 2033 | 2032-12-21T07:56:02.560Z | 407 | 19 | 29 | 14 | 13 | intercalary | intercalary | intercalary; prior project experiment |
| 2109 | 2108-12-21T18:34:15.413Z | 1347 | 19 | 30 | 16 | 13 | intercalary | normal | not supplied |
| 2185 | 2184-12-21T05:16:42.263Z | 2287 | 19 | 30 | 15 | 13 | intercalary | intercalary | not supplied |

Recomputed1966 night=28;2033 night=19. Both match the previous engine audit fields, asserted after calculation. Independent/prior classifications are only the six supplied cases; other comparisons remain algorithm outputs.

## Every fixed-night threshold (diagnostic, none selected)

| N (normal through N) | Independent disagreements /total | Angle | Night | Elapsed | Anchors |
| ---: | --- | --- | --- | --- | --- |
| 1 | 0/6 | 370/599 | 348/599 | 358/599 | 354/592 |
| 2 | 0/6 | 350/599 | 328/599 | 338/599 | 335/592 |
| 3 | 0/6 | 329/599 | 307/599 | 317/599 | 314/592 |
| 4 | 0/6 | 310/599 | 288/599 | 298/599 | 296/592 |
| 5 | 0/6 | 289/599 | 267/599 | 277/599 | 275/592 |
| 6 | 0/6 | 268/599 | 246/599 | 256/599 | 254/592 |
| 7 | 0/6 | 249/599 | 227/599 | 237/599 | 235/592 |
| 8 | 0/6 | 226/599 | 204/599 | 214/599 | 213/592 |
| 9 | 0/6 | 206/599 | 184/599 | 194/599 | 194/592 |
| 10 | 0/6 | 190/599 | 168/599 | 178/599 | 178/592 |
| 11 | 0/6 | 168/599 | 146/599 | 156/599 | 156/592 |
| 12 | 0/6 | 144/599 | 122/599 | 132/599 | 132/592 |
| 13 | 0/6 | 127/599 | 105/599 | 115/599 | 115/592 |
| 14 | 0/6 | 106/599 | 84/599 | 94/599 | 94/592 |
| 15 | 0/6 | 86/599 | 64/599 | 74/599 | 74/592 |
| 16 | 0/6 | 66/599 | 44/599 | 54/599 | 54/592 |
| 17 | 1/6 | 46/599 | 24/599 | 34/599 | 34/592 |
| 18 | 3/6 | 40/599 | 22/599 | 22/599 | 28/592 |
| 19 | 4/6 | 51/599 | 43/599 | 33/599 | 45/592 |
| 20 | 4/6 | 71/599 | 63/599 | 53/599 | 65/592 |
| 21 | 4/6 | 91/599 | 83/599 | 73/599 | 84/592 |
| 22 | 4/6 | 109/599 | 101/599 | 91/599 | 102/592 |
| 23 | 4/6 | 133/599 | 125/599 | 115/599 | 126/592 |
| 24 | 4/6 | 151/599 | 143/599 | 133/599 | 144/592 |
| 25 | 4/6 | 169/599 | 161/599 | 151/599 | 162/592 |
| 26 | 4/6 | 193/599 | 185/599 | 175/599 | 185/592 |
| 27 | 4/6 | 211/599 | 203/599 | 193/599 | 203/592 |
| 28 | 5/6 | 230/599 | 226/599 | 216/599 | 225/592 |
| 29 | 5/6 | 223/599 | 235/599 | 225/599 | 224/592 |

Thresholds with zero disagreements by comparison target: {"independent":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],"angle":[],"night":[],"elapsed":[],"anchor":[]}. Independent expectations contain only intercalary cases, no independently established normal cases for this series. Thus satisfying those positive examples cannot establish a clean separating boundary. The existing project experiment's2034-normal expectation refers to its own recursively assigned Yulemoon scheme, not an independently named experimental Ereryule classification; it is not promoted into independent ground truth here.

The14/15,15/16,16/17,and17/18 candidates are rowsN14,15,16,17 above. Exact disagreement-year lists for every threshold and comparator are in JSON. The raw distribution precedes this enumeration; anchor agreement is diagnostic only and no optimum is selected.

## Full-moon-relative and lunar-half formulations

| Model | Independent disagreements /total | Angle | Night | Elapsed | Anchors |
| --- | --- | --- | --- | --- | --- |
| fullMoonNight | 0/6 | 91/599 | 69/599 | 79/599 | 79/592 |
| fullMoonNightPlus1 | 0/6 | 71/599 | 49/599 | 59/599 | 59/592 |
| fullMoonNightPlus2 | 1/6 | 52/599 | 30/599 | 40/599 | 40/592 |
| lunarHalfExactWaning | 0/6 | 91/599 | 67/599 | 77/599 | 79/592 |
| lunarHalfWaningOutsideFullMoonRegion | 0/6 | 54/599 | 30/599 | 40/599 | 42/592 |
| numberedSecondHalf | 0/6 | 95/599 | 73/599 | 83/599 | 83/592 |

FullMoonNight means normal on/before the identifying Full Moon night; +1/+2 move that discrete dividing point. Exact waning uses the unchanged directed astronomical phase angle>=180degrees. The full-moon-region variant additionally treats the engine eight-bin Full Moon region as normal. This region overlaps both waxing and waning states and is not a third disjoint physical state. NumberedSecondHalf uses night>monthLength/2; it differs for29versus30 nights. All these are explicitly defined diagnostics, not established policy.

## Separate month-length results

### 29-night containing months (238)

| Night | Count | Following years | Anchor12/13/invalid | Night N/I | Elapsed N/I | Angle N/I | Waxing/waning | Full-region count |
| ---: | ---: | --- | --- | --- | --- | --- | --- | ---: |
| 1 | 9 | 1616, 1730, 1787, 1806, 1844, 1901, 1912, 2064, 2121 | 9/0/0 | 9/0 | 9/0 | 9/0 | 9/0 | 0 |
| 2 | 7 | 1760, 1779, 1817, 1874, 1893, 1988, 2151 | 7/0/0 | 7/0 | 7/0 | 7/0 | 7/0 | 0 |
| 3 | 8 | 1627, 1646, 1703, 1741, 1961, 2075, 2132, 2189 | 8/0/0 | 8/0 | 8/0 | 8/0 | 8/0 | 0 |
| 4 | 6 | 1657, 1714, 2048, 2105, 2124, 2162 | 6/0/0 | 6/0 | 6/0 | 6/0 | 6/0 | 0 |
| 5 | 7 | 1801, 1858, 1877, 1915, 1972, 1991, 2086 | 7/0/0 | 7/0 | 7/0 | 7/0 | 7/0 | 0 |
| 6 | 9 | 1630, 1668, 1725, 1744, 1782, 1839, 1850, 2002, 2059 | 9/0/0 | 9/0 | 9/0 | 9/0 | 9/0 | 0 |
| 7 | 9 | 1698, 1717, 1755, 1812, 1831, 1926, 2089, 2146, 2184 | 9/0/0 | 9/0 | 9/0 | 9/0 | 9/0 | 0 |
| 8 | 9 | 1641, 1679, 1899, 1975, 2013, 2070, 2127, 2176, 2195 | 9/0/0 | 9/0 | 9/0 | 9/0 | 9/0 | 0 |
| 9 | 9 | 1652, 1728, 1929, 1986, 2043, 2062, 2100, 2119, 2157 | 9/0/0 | 9/0 | 9/0 | 9/0 | 9/0 | 0 |
| 10 | 6 | 1739, 1796, 1815, 1853, 1910, 2024 | 6/0/0 | 6/0 | 6/0 | 6/0 | 6/0 | 0 |
| 11 | 8 | 1606, 1663, 1682, 1777, 1788, 1826, 1940, 1997 | 8/0/0 | 8/0 | 8/0 | 8/0 | 8/0 | 0 |
| 12 | 12 | 1636, 1655, 1693, 1712, 1750, 1769, 2027, 2084, 2122, 2141, 2160, 2198 | 12/0/0 | 12/0 | 12/0 | 12/0 | 12/0 | 0 |
| 13 | 8 | 1617, 1837, 1913, 1951, 2008, 2114, 2133, 2171 | 8/0/0 | 8/0 | 8/0 | 8/0 | 8/0 | 6 |
| 14 | 7 | 1867, 1924, 1981, 2000, 2038, 2057, 2095 | 7/0/0 | 7/0 | 7/0 | 7/0 | 6/1 | 7 |
| 15 | 9 | 1677, 1734, 1753, 1791, 1810, 1848, 1962, 2011, 2182 | 9/0/0 | 9/0 | 9/0 | 9/0 | 0/9 | 9 |
| 16 | 8 | 1715, 1726, 1764, 1821, 1840, 1878, 1935, 2155 | 8/0/0 | 8/0 | 8/0 | 8/0 | 0/8 | 5 |
| 17 | 10 | 1631, 1650, 1688, 1707, 2022, 2060, 2079, 2098, 2136, 2193 | 10/0/0 | 10/0 | 10/0 | 10/0 | 0/10 | 1 |
| 18 | 5 | 1775, 1851, 2052, 2071, 2166 | 2/3/0 | 2/3 | 4/1 | 2/3 | 0/5 | 0 |
| 19 | 10 | 1604, 1805, 1862, 1900, 1919, 1938, 1976, 1995, 2033, 2196 | 0/10/0 | 0/10 | 1/9 | 0/10 | 0/10 | 0 |
| 20 | 8 | 1615, 1672, 1691, 1729, 1748, 1786, 1949, 2120 | 0/8/0 | 0/8 | 0/8 | 0/8 | 0/8 | 0 |
| 21 | 9 | 1664, 1702, 1759, 1778, 1816, 1873, 2036, 2093, 2150 | 0/9/0 | 0/9 | 0/9 | 0/9 | 0/9 | 0 |
| 22 | 6 | 1626, 1645, 1960, 2017, 2074, 2131 | 0/6/0 | 0/6 | 0/6 | 0/6 | 0/6 | 0 |
| 23 | 9 | 1713, 1789, 1933, 1990, 2009, 2047, 2104, 2123, 2161 | 0/9/0 | 0/9 | 0/9 | 0/9 | 0/9 | 0 |
| 24 | 9 | 1743, 1762, 1800, 1857, 1876, 1914, 1971, 2134, 2172 | 0/9/0 | 0/9 | 0/9 | 0/9 | 0/9 | 0 |
| 25 | 6 | 1610, 1629, 1667, 1686, 1724, 2058 | 0/6/0 | 0/6 | 0/6 | 0/6 | 0/6 | 0 |
| 26 | 11 | 1602, 1640, 1697, 1716, 1754, 1811, 1974, 2031, 2069, 2088, 2145 | 0/11/0 | 0/11 | 0/11 | 0/11 | 0/11 | 0 |
| 27 | 7 | 1727, 1860, 1898, 1955, 2012, 2080, 2118 | 0/7/0 | 0/7 | 0/7 | 0/7 | 0/7 | 0 |
| 28 | 9 | 1651, 1871, 1928, 1947, 1985, 2042, 2061, 2099, 2156 | 0/9/0 | 0/9 | 0/9 | 1/8 | 0/9 | 0 |
| 29 | 8 | 1624, 1681, 1738, 1795, 1814, 1852, 1909, 2072 | 5/3/0 | 3/5 | 3/5 | 7/1 | 3/5 | 0 |
| 30 | 0 |  | 0/0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0 |

| N (normal through N) | Independent disagreements /total | Angle | Night | Elapsed | Anchors |
| ---: | --- | --- | --- | --- | --- |
| 1 | 0/1 | 142/238 | 137/238 | 140/238 | 139/238 |
| 2 | 0/1 | 135/238 | 130/238 | 133/238 | 132/238 |
| 3 | 0/1 | 127/238 | 122/238 | 125/238 | 124/238 |
| 4 | 0/1 | 121/238 | 116/238 | 119/238 | 118/238 |
| 5 | 0/1 | 114/238 | 109/238 | 112/238 | 111/238 |
| 6 | 0/1 | 105/238 | 100/238 | 103/238 | 102/238 |
| 7 | 0/1 | 96/238 | 91/238 | 94/238 | 93/238 |
| 8 | 0/1 | 87/238 | 82/238 | 85/238 | 84/238 |
| 9 | 0/1 | 78/238 | 73/238 | 76/238 | 75/238 |
| 10 | 0/1 | 72/238 | 67/238 | 70/238 | 69/238 |
| 11 | 0/1 | 64/238 | 59/238 | 62/238 | 61/238 |
| 12 | 0/1 | 52/238 | 47/238 | 50/238 | 49/238 |
| 13 | 0/1 | 44/238 | 39/238 | 42/238 | 41/238 |
| 14 | 0/1 | 37/238 | 32/238 | 35/238 | 34/238 |
| 15 | 0/1 | 28/238 | 23/238 | 26/238 | 25/238 |
| 16 | 0/1 | 20/238 | 15/238 | 18/238 | 17/238 |
| 17 | 0/1 | 10/238 | 5/238 | 8/238 | 7/238 |
| 18 | 0/1 | 11/238 | 6/238 | 5/238 | 8/238 |
| 19 | 1/1 | 21/238 | 16/238 | 13/238 | 18/238 |
| 20 | 1/1 | 29/238 | 24/238 | 21/238 | 26/238 |
| 21 | 1/1 | 38/238 | 33/238 | 30/238 | 35/238 |
| 22 | 1/1 | 44/238 | 39/238 | 36/238 | 41/238 |
| 23 | 1/1 | 53/238 | 48/238 | 45/238 | 50/238 |
| 24 | 1/1 | 62/238 | 57/238 | 54/238 | 59/238 |
| 25 | 1/1 | 68/238 | 63/238 | 60/238 | 65/238 |
| 26 | 1/1 | 79/238 | 74/238 | 71/238 | 76/238 |
| 27 | 1/1 | 86/238 | 81/238 | 78/238 | 83/238 |
| 28 | 1/1 | 93/238 | 90/238 | 87/238 | 92/238 |
| 29 | 1/1 | 87/238 | 92/238 | 89/238 | 90/238 |

| Model | Independent disagreements /total | Angle | Night | Elapsed | Anchors |
| --- | --- | --- | --- | --- | --- |
| fullMoonNight | 0/1 | 34/238 | 29/238 | 32/238 | 31/238 |
| fullMoonNightPlus1 | 0/1 | 26/238 | 21/238 | 24/238 | 23/238 |
| fullMoonNightPlus2 | 0/1 | 16/238 | 11/238 | 14/238 | 13/238 |
| lunarHalfExactWaning | 0/1 | 35/238 | 30/238 | 33/238 | 32/238 |
| lunarHalfWaningOutsideFullMoonRegion | 0/1 | 19/238 | 14/238 | 17/238 | 16/238 |
| numberedSecondHalf | 0/1 | 37/238 | 32/238 | 35/238 | 34/238 |

### 30-night containing months (361)

| Night | Count | Following years | Anchor12/13/invalid | Night N/I | Elapsed N/I | Angle N/I | Waxing/waning | Full-region count |
| ---: | ---: | --- | --- | --- | --- | --- | --- | ---: |
| 1 | 11 | 1605, 1662, 1673, 1768, 1825, 1882, 1958, 1996, 2102, 2159, 2178 | 11/0/0 | 10/1 | 10/1 | 11/0 | 10/1 | 0 |
| 2 | 13 | 1635, 1654, 1692, 1711, 1749, 1931, 1969, 2007, 2026, 2045, 2083, 2140, 2197 | 12/0/1 | 13/0 | 13/0 | 13/0 | 13/0 | 0 |
| 3 | 13 | 1665, 1684, 1722, 1798, 1836, 1855, 1904, 1950, 1999, 2018, 2056, 2113, 2170 | 13/0/0 | 13/0 | 13/0 | 13/0 | 13/0 | 0 |
| 4 | 13 | 1608, 1771, 1809, 1828, 1866, 1885, 1923, 1942, 1980, 2037, 2094, 2143, 2200 | 12/0/1 | 13/0 | 13/0 | 13/0 | 13/0 | 0 |
| 5 | 14 | 1619, 1638, 1676, 1695, 1733, 1752, 1790, 1847, 1896, 1953, 2010, 2029, 2067, 2181 | 14/0/0 | 14/0 | 14/0 | 14/0 | 14/0 | 0 |
| 6 | 12 | 1611, 1706, 1763, 1820, 1934, 2040, 2097, 2116, 2135, 2154, 2173, 2192 | 12/0/0 | 12/0 | 12/0 | 12/0 | 12/0 | 0 |
| 7 | 10 | 1649, 1687, 1793, 1869, 1907, 1945, 1964, 1983, 2021, 2078 | 10/0/0 | 10/0 | 10/0 | 10/0 | 10/0 | 0 |
| 8 | 14 | 1603, 1622, 1660, 1736, 1774, 1842, 1888, 1937, 1956, 1994, 2032, 2051, 2108, 2165 | 13/0/1 | 14/0 | 14/0 | 14/0 | 14/0 | 0 |
| 9 | 11 | 1690, 1709, 1747, 1766, 1804, 1823, 1861, 1880, 1918, 2081, 2138 | 10/0/1 | 11/0 | 11/0 | 11/0 | 11/0 | 0 |
| 10 | 10 | 1614, 1633, 1671, 1785, 1834, 1891, 1948, 1967, 2005, 2187 | 10/0/0 | 10/0 | 10/0 | 10/0 | 10/0 | 0 |
| 11 | 14 | 1644, 1701, 1720, 1758, 1872, 1978, 2035, 2054, 2073, 2092, 2111, 2130, 2149, 2168 | 14/0/0 | 14/0 | 14/0 | 14/0 | 14/0 | 0 |
| 12 | 12 | 1625, 1731, 1807, 1845, 1864, 1883, 1902, 1921, 1959, 2016, 2065, 2179 | 12/0/0 | 12/0 | 12/0 | 12/0 | 12/0 | 0 |
| 13 | 9 | 1674, 1780, 1875, 1894, 1932, 1970, 1989, 2046, 2103 | 9/0/0 | 9/0 | 9/0 | 9/0 | 9/0 | 4 |
| 14 | 14 | 1628, 1647, 1685, 1704, 1723, 1742, 1761, 1799, 1818, 1856, 2019, 2076, 2152, 2190 | 14/0/0 | 14/0 | 14/0 | 14/0 | 14/0 | 14 |
| 15 | 11 | 1609, 1620, 1666, 1772, 1829, 1886, 1905, 1943, 2106, 2125, 2163 | 11/0/0 | 11/0 | 11/0 | 11/0 | 5/6 | 11 |
| 16 | 12 | 1639, 1658, 1696, 1859, 1916, 1973, 1992, 2030, 2049, 2068, 2087, 2144 | 12/0/0 | 12/0 | 12/0 | 12/0 | 0/12 | 12 |
| 17 | 10 | 1669, 1745, 1783, 1802, 1897, 1954, 1965, 2003, 2117, 2174 | 10/0/0 | 10/0 | 10/0 | 10/0 | 0/10 | 3 |
| 18 | 13 | 1612, 1718, 1756, 1813, 1832, 1870, 1889, 1908, 1927, 1946, 1984, 2041, 2147 | 10/3/0 | 8/5 | 11/2 | 10/3 | 0/13 | 0 |
| 19 | 13 | 1623, 1642, 1661, 1680, 1699, 1737, 1794, 1957, 2014, 2090, 2109, 2128, 2185 | 3/10/0 | 1/12 | 5/8 | 6/7 | 0/13 | 0 |
| 20 | 12 | 1653, 1710, 1767, 1824, 1843, 1881, 2044, 2063, 2101, 2139, 2158, 2177 | 0/12/0 | 0/12 | 0/12 | 0/12 | 0/12 | 0 |
| 21 | 11 | 1634, 1797, 1854, 1911, 1930, 1968, 1987, 2006, 2025, 2082, 2188 | 0/10/1 | 0/11 | 0/11 | 0/11 | 0/11 | 0 |
| 22 | 12 | 1607, 1683, 1721, 1740, 1835, 1892, 1903, 1941, 1998, 2055, 2112, 2169 | 0/12/0 | 0/12 | 0/12 | 0/12 | 0/12 | 0 |
| 23 | 15 | 1656, 1694, 1751, 1770, 1808, 1827, 1846, 1865, 1884, 1922, 1979, 2085, 2142, 2180, 2199 | 0/15/0 | 0/15 | 0/15 | 0/15 | 0/15 | 0 |
| 24 | 9 | 1618, 1637, 1675, 1732, 1838, 1895, 1952, 2028, 2066 | 0/9/0 | 0/9 | 0/9 | 0/9 | 0/9 | 0 |
| 25 | 12 | 1648, 1705, 1781, 1819, 1982, 2001, 2039, 2077, 2096, 2115, 2153, 2191 | 0/12/0 | 0/12 | 0/12 | 0/12 | 0/12 | 0 |
| 26 | 13 | 1735, 1792, 1830, 1849, 1868, 1887, 1906, 1925, 1944, 1963, 2020, 2126, 2183 | 0/12/1 | 0/13 | 0/13 | 0/13 | 0/13 | 0 |
| 27 | 11 | 1621, 1659, 1678, 1773, 1841, 1879, 1936, 1993, 2050, 2107, 2164 | 0/11/0 | 0/11 | 0/11 | 0/11 | 0/11 | 0 |
| 28 | 14 | 1632, 1689, 1708, 1746, 1765, 1784, 1803, 1822, 1917, 1966, 2023, 2137, 2175, 2194 | 0/13/1 | 0/14 | 0/14 | 1/13 | 0/14 | 0 |
| 29 | 9 | 1613, 1670, 1776, 1833, 1890, 2004, 2110, 2167, 2186 | 4/5/0 | 1/8 | 1/8 | 5/4 | 1/8 | 0 |
| 30 | 14 | 1643, 1700, 1719, 1757, 1863, 1920, 1939, 1977, 2015, 2034, 2053, 2091, 2129, 2148 | 10/4/0 | 8/6 | 8/6 | 14/0 | 8/6 | 0 |

| N (normal through N) | Independent disagreements /total | Angle | Night | Elapsed | Anchors |
| ---: | --- | --- | --- | --- | --- |
| 1 | 0/5 | 228/361 | 211/361 | 218/361 | 215/354 |
| 2 | 0/5 | 215/361 | 198/361 | 205/361 | 203/354 |
| 3 | 0/5 | 202/361 | 185/361 | 192/361 | 190/354 |
| 4 | 0/5 | 189/361 | 172/361 | 179/361 | 178/354 |
| 5 | 0/5 | 175/361 | 158/361 | 165/361 | 164/354 |
| 6 | 0/5 | 163/361 | 146/361 | 153/361 | 152/354 |
| 7 | 0/5 | 153/361 | 136/361 | 143/361 | 142/354 |
| 8 | 0/5 | 139/361 | 122/361 | 129/361 | 129/354 |
| 9 | 0/5 | 128/361 | 111/361 | 118/361 | 119/354 |
| 10 | 0/5 | 118/361 | 101/361 | 108/361 | 109/354 |
| 11 | 0/5 | 104/361 | 87/361 | 94/361 | 95/354 |
| 12 | 0/5 | 92/361 | 75/361 | 82/361 | 83/354 |
| 13 | 0/5 | 83/361 | 66/361 | 73/361 | 74/354 |
| 14 | 0/5 | 69/361 | 52/361 | 59/361 | 60/354 |
| 15 | 0/5 | 58/361 | 41/361 | 48/361 | 49/354 |
| 16 | 0/5 | 46/361 | 29/361 | 36/361 | 37/354 |
| 17 | 1/5 | 36/361 | 19/361 | 26/361 | 27/354 |
| 18 | 3/5 | 29/361 | 16/361 | 17/361 | 20/354 |
| 19 | 3/5 | 30/361 | 27/361 | 20/361 | 27/354 |
| 20 | 3/5 | 42/361 | 39/361 | 32/361 | 39/354 |
| 21 | 3/5 | 53/361 | 50/361 | 43/361 | 49/354 |
| 22 | 3/5 | 65/361 | 62/361 | 55/361 | 61/354 |
| 23 | 3/5 | 80/361 | 77/361 | 70/361 | 76/354 |
| 24 | 3/5 | 89/361 | 86/361 | 79/361 | 85/354 |
| 25 | 3/5 | 101/361 | 98/361 | 91/361 | 97/354 |
| 26 | 3/5 | 114/361 | 111/361 | 104/361 | 109/354 |
| 27 | 3/5 | 125/361 | 122/361 | 115/361 | 120/354 |
| 28 | 4/5 | 137/361 | 136/361 | 129/361 | 133/354 |
| 29 | 4/5 | 136/361 | 143/361 | 136/361 | 134/354 |

| Model | Independent disagreements /total | Angle | Night | Elapsed | Anchors |
| --- | --- | --- | --- | --- | --- |
| fullMoonNight | 0/5 | 57/361 | 40/361 | 47/361 | 48/354 |
| fullMoonNightPlus1 | 0/5 | 45/361 | 28/361 | 35/361 | 36/354 |
| fullMoonNightPlus2 | 1/5 | 36/361 | 19/361 | 26/361 | 27/354 |
| lunarHalfExactWaning | 0/5 | 56/361 | 37/361 | 44/361 | 47/354 |
| lunarHalfWaningOutsideFullMoonRegion | 0/5 | 35/361 | 16/361 | 23/361 | 26/354 |
| numberedSecondHalf | 0/5 | 58/361 | 41/361 | 48/361 | 49/354 |

## Waxing/waning versus numbered nights

The experimental months begin around astronomical New Moon/crescent and identify a Full Moon near Night14/15/16. The night itself is a discrete bucket: before/after the identifying Full Moon instant can differ within its numbered night. Raw per-night waxing/waning and full-region counts are above; each JSON row records exact phase, angle, illumination, fullMoonNightNumber, and temporal relation to the identifying Full Moon. Neither coarse phase nor night number is assumed authoritative.

## Relationship to conjunction-night distance

Remaining nights exclusive of current night =length-night. Boundaries from current night opening to month end =length-night+1. For each row we record offset to NEXT conjunction at/after solstice separately from the conjunction ending the containing month's identifying lunation. The latter can already precede a very late-month solstice, so the two conjunctions must not be conflated. Residual histogram (next conjunction night offset minus boundaries to month end): {"0":93,"28":7,"29":5,"-1":396,"-2":97,"-30":1}.

| Solstice night | Observed full-moon nights | Next-conjunction offsets |
| ---: | --- | --- |
| 1 | 16, 14, 15 | 0, 28, 29 |
| 2 | 15, 16, 14 | 27, 28, 29 |
| 3 | 14, 15, 16 | 26, 27 |
| 4 | 15, 14, 16 | 25, 26 |
| 5 | 15, 16, 14 | 24, 25 |
| 6 | 15, 14, 16 | 23, 24 |
| 7 | 15, 14, 16 | 22, 23, 24 |
| 8 | 15, 14, 16 | 21, 22 |
| 9 | 14, 15, 16 | 20, 21 |
| 10 | 16, 15, 14 | 19, 20 |
| 11 | 15, 14, 16 | 18, 19 |
| 12 | 15, 14, 16 | 17, 18, 19 |
| 13 | 14, 15 | 16, 17 |
| 14 | 15, 16, 14 | 15, 16, 17 |
| 15 | 15, 16, 14 | 14, 15 |
| 16 | 15, 14, 16 | 13, 14, 15 |
| 17 | 15, 14, 16 | 12, 13 |
| 18 | 15, 14 | 11, 12 |
| 19 | 15, 16, 14 | 10, 11, 12 |
| 20 | 15, 14 | 9, 10 |
| 21 | 15, 14, 16 | 8, 9, 10 |
| 22 | 15, 14, 16 | 7, 8, 9 |
| 23 | 15, 14, 16 | 6, 7 |
| 24 | 15, 16, 14 | 5, 6 |
| 25 | 14, 15 | 4, 5 |
| 26 | 14, 15, 16 | 3, 4, 5 |
| 27 | 15, 16, 14 | 2, 3 |
| 28 | 15, 14 | 1, 2, 3 |
| 29 | 16, 14, 15 | 0, 1, 30 |
| 30 | 15 | 0, 29, 30 |

Late-month position generally reduces the distance to conjunction, but variable29/30length and conjunction position relative to the regulated opening prevent assuming exact equivalence. For each29/30 subgroup the threshold and full-moon-relative results expose counterexamples rather than repairing them. Full disagreement-year lists support review.

## Interpretation and remaining prerequisite

A fixed numbered-night comparison is operationally the simplest candidate because it uses the existing night assignment directly. Full-moon-relative formulations accommodate the varying identifying Full Moon night but add another input; exact waxing/waning reintroduces an astronomical phase condition. No formulation is adopted. An independent experimental month-naming/year policy is required before calling any of these an Ereryule rule or verifying Ereryule exceptions. Numerical containment alone does not supply that missing policy, and positive-only independent expectations cannot determine a unique normal/intercalary dividing point.

## Reproduction and checks

`node scripts/audit-ereryule-solstice-intercalation.mjs`. Assertions verify599 solstice placements, unchanged astronomical timestamps against prior data where available, exact containing-month end/length reproduction,29/30lengths, numbered-night containment from the accepted API, prior1966/2033 placements, conjunction offsets, saved CSV continuity, and unchanged SHA-256 hashes of Calendar.js, Astronomy.js, and both accepted experimental data files. No threshold is asserted. JSON explicitly records all unresolved names and unavailable comparison fields. No production or prior audit file is overwritten.
