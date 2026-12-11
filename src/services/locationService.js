const LOCATION_STORAGE_KEY = "germanic-calendar.location";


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