const LOCATION_STORAGE_KEY = "germanic-calendar.location";
const SEARCH_CACHE_KEY = "germanic-calendar.search-cache";
const SEARCH_CACHE_TTL = 30 * 24 * 60 * 60 * 1000;
const SEARCH_CACHE_LIMIT = 50;


/**
 * Resolves a geographic location to an IANA time zone.
 *
 * Uses a locally bundled geographic dataset rather
 * than an external API.
 */
export async function lookupTimeZone(latitude, longitude) {
    const { default: tzlookup } =
        await import("@photostructure/tz-lookup");

    const timeZone = tzlookup(latitude, longitude);

    // Ensure the time zone is supported by the runtime.
    new Intl.DateTimeFormat("en", { timeZone });

    return timeZone;
}

/**
 * Resolves the device location's geographic time zone.
 * Falls back to the device's configured time zone
 * if geographic resolution fails.
 */
export async function lookupDeviceTimeZone(latitude, longitude) {
    try {
        return await lookupTimeZone(latitude, longitude);
    } catch {
        return Intl.DateTimeFormat()
            .resolvedOptions().timeZone;
    }
}

/**
 * Validates and returns a normalized location object.
 */
export function validateLocation(location) {
    const { latitude, longitude, timeZone } = location;

    if (!Number.isFinite(latitude) || Math.abs(latitude) > 90
        || !Number.isFinite(longitude) || Math.abs(longitude) > 180) {
        throw new Error("Invalid coordinates");
    }

    if (typeof timeZone !== "string" || !timeZone.trim()) {
        throw new Error("Time zone unavailable");
    }

    new Intl.DateTimeFormat("en", { timeZone });

    return { latitude, longitude, timeZone };
}

/**
 * Persists a valid location across browser sessions.
 */
export function saveLocation(location) {
    try {
        const validatedLocation = validateLocation(location);

        localStorage.setItem(
            LOCATION_STORAGE_KEY,
            JSON.stringify(validatedLocation)
        );

        return true;
    } catch {
        return false;
    }
}

/**
 * Retrieves a previously saved location.
 * Returns null if no valid saved location exists.
 */
export function loadSavedLocation() {
    try {
        const stored = localStorage.getItem(
            LOCATION_STORAGE_KEY
        );

        if (!stored) return null;

        return validateLocation(JSON.parse(stored));
    } catch {
        return null;
    }
}

/**
 * Normalizes a search query for consistent cache matching.
 */
function normalizeSearchQuery(query) {
    return query.trim().toLowerCase();
}

/**
 * Retrieves valid, unexpired search cache entries.
 */
function loadSearchCache() {
    try {
        const stored = localStorage.getItem(SEARCH_CACHE_KEY);

        if (!stored) return [];

        const cache = JSON.parse(stored);

        if (!Array.isArray(cache)) return [];

        const now = Date.now();

        return cache.filter(entry =>
            entry &&
            typeof entry.query === "string" &&
            Array.isArray(entry.results) &&
            entry.results.length > 0 &&
            Number.isFinite(entry.savedAt) &&
            entry.savedAt <= now &&
            now - entry.savedAt < SEARCH_CACHE_TTL
        );
    } catch {
        return [];
    }
}

/**
 * Stores successful search results in localStorage.
 */
function saveSearchResults(query, results) {
    if (!Array.isArray(results) || !results.length) return;

    try {
        const cache = loadSearchCache()
            .filter(entry => entry.query !== query);

        cache.unshift({
            query,
            results,
            savedAt: Date.now()
        });

        localStorage.setItem(
            SEARCH_CACHE_KEY,
            JSON.stringify(
                cache.slice(0, SEARCH_CACHE_LIMIT)
            )
        );
    } catch {
        // Search remains functional if storage is unavailable.
    }
}

/**
 * Searches for cities or postal codes.
 * Uses cached results before requesting Open-Meteo.
 */
export async function searchLocations(query) {
    const normalizedQuery = normalizeSearchQuery(query);

    if (!normalizedQuery) return [];

    const cached = loadSearchCache().find(
        entry => entry.query === normalizedQuery
    );

    if (cached) {
        return cached.results;
    }

    const url = new URL(
        "https://geocoding-api.open-meteo.com/v1/search"
    );

    url.search = new URLSearchParams({
        name: query.trim(),
        count: 5,
        language: "en"
    });

    const response = await fetch(url, {
        signal: AbortSignal.timeout(10_000)
    });

    if (response.status === 429) {
        throw new Error("Location search rate limit exceeded");
    }

    if (!response.ok) {
        throw new Error("Location lookup failed");
    }

    const { results = [] } = await response.json();

    if (!Array.isArray(results)) {
        throw new Error("Invalid location search response");
    }

    saveSearchResults(normalizedQuery, results);

    return results;
}