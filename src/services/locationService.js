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