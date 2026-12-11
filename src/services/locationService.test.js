import { describe, it, expect, vi, afterEach } from "vitest";
import tzlookup from "@photostructure/tz-lookup";
import {
    lookupTimeZone,
    lookupDeviceTimeZone
} from "./locationService.js";

vi.mock("@photostructure/tz-lookup", async (importOriginal) => {
    const original = await importOriginal();

    return {
        ...original,
        default: vi.fn(original.default)
    };
});

describe("Geographic Time Zone Resolution", () => {
    it.each([
        ["Lake Arrowhead", 34.2257, -117.1890, "America/Los_Angeles"],
        ["Uppsala", 59.8586, 17.6389, "Europe/Stockholm"],
        ["Reykjavik", 64.1466, -21.9426, "Atlantic/Reykjavik"],
        ["London", 51.5074, -0.1278, "Europe/London"],
        ["Tromso", 69.6492, 18.9553, "Europe/Oslo"],
        ["Tokyo", 35.6762, 139.6503, "Asia/Tokyo"],
        ["Sydney", -33.8688, 151.2093, "Australia/Sydney"],
        ["New York", 40.7128, -74.0060, "America/New_York"],
    ])(
        "resolves the correct time zone for %s",
        async (name, latitude, longitude, expected) => {
            expect(
                await lookupTimeZone(latitude, longitude)
            ).toBe(expected);
        }
    );

    it.each([
        [91, 0],
        [-91, 0],
        [0, 181],
        [0, -181],
        [NaN, 0],
        [0, NaN],
    ])(
        "rejects invalid coordinates (%s, %s)",
        async (latitude, longitude) => {
            await expect(
                lookupTimeZone(latitude, longitude)
            ).rejects.toThrow();
        }
    );
});

describe("Device Time Zone Fallback", () => {

    afterEach(() => {
        tzlookup.mockReset();
    });

    it("prioritizes geographic time zone resolution", async () => {
        tzlookup.mockReturnValue("Europe/Stockholm");

        const result = await lookupDeviceTimeZone(
            59.8586, 17.6389
        );

        expect(result).toBe("Europe/Stockholm");
    });

    it("falls back to the device time zone when lookup fails", async () => {
        tzlookup.mockImplementation(() => {
            throw new Error("Geographic lookup failed");
        });

        const expected = Intl.DateTimeFormat()
            .resolvedOptions().timeZone;

        const result = await lookupDeviceTimeZone(
            34.2257, -117.1890
        );

        expect(result).toBe(expected);
    });

    it("rejects unsupported geographic time zones", async () => {
        tzlookup.mockReturnValue("Invalid/TimeZone");

        await expect(
            lookupTimeZone(34.2257, -117.1890)
        ).rejects.toThrow();
    });

    it("does not use the device fallback for direct geographic lookups", async () => {
        tzlookup.mockImplementation(() => {
            throw new Error("Geographic lookup failed");
        });

        await expect(
            lookupTimeZone(59.8586, 17.6389)
        ).rejects.toThrow();
    });
});