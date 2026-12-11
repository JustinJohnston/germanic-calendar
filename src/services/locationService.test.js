import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import tzlookup from "@photostructure/tz-lookup";
import {
    lookupTimeZone,
    lookupDeviceTimeZone,
    validateLocation,
    saveLocation,
    loadSavedLocation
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

describe("Location Persistence", () => {

    const STORAGE_KEY = "germanic-calendar.location";

    const validLocation = {
        latitude: 34.2257,
        longitude: -117.1890,
        timeZone: "America/Los_Angeles"
    };

    beforeEach(() => {
        const storage = new Map();

        vi.stubGlobal("localStorage", {
            getItem: vi.fn(key => storage.get(key) ?? null),
            setItem: vi.fn((key, value) => {
                storage.set(key, String(value));
            }),
            removeItem: vi.fn(key => storage.delete(key)),
            clear: vi.fn(() => storage.clear())
        });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("saves and retrieves a valid location", () => {
        expect(saveLocation(validLocation)).toBe(true);
        expect(loadSavedLocation()).toEqual(validLocation);
    });

    it("overwrites a previously saved location", () => {
        saveLocation(validLocation);

        const newLocation = {
            latitude: 59.8586,
            longitude: 17.6389,
            timeZone: "Europe/Stockholm"
        };

        expect(saveLocation(newLocation)).toBe(true);
        expect(loadSavedLocation()).toEqual(newLocation);
    });

    it("returns null when no saved location exists", () => {
        expect(loadSavedLocation()).toBeNull();
    });

    it("returns null when stored JSON is corrupted", () => {
        localStorage.setItem(STORAGE_KEY, "invalid JSON");

        expect(loadSavedLocation()).toBeNull();
    });

    it.each([
        { ...validLocation, latitude: 91 },
        { ...validLocation, longitude: 181 },
        { ...validLocation, timeZone: "Invalid/TimeZone" },
        { ...validLocation, timeZone: null },
        { ...validLocation, latitude: "34.2257" }
    ])("rejects invalid stored location: %j", location => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(location)
        );

        expect(loadSavedLocation()).toBeNull();
    });

    it("does not save an invalid location", () => {
        const invalidLocation = {
            ...validLocation,
            latitude: 100
        };

        expect(saveLocation(invalidLocation)).toBe(false);
        expect(localStorage.setItem).not.toHaveBeenCalled();
    });

    it("handles storage read failures gracefully", () => {
        localStorage.getItem.mockImplementation(() => {
            throw new Error("Storage unavailable");
        });

        expect(loadSavedLocation()).toBeNull();
    });

    it("handles storage write failures gracefully", () => {
        localStorage.setItem.mockImplementation(() => {
            throw new Error("Storage unavailable");
        });

        expect(saveLocation(validLocation)).toBe(false);
    });

    it("preserves full coordinate precision", () => {
        const location = {
            latitude: 34.225712345678,
            longitude: -117.189012345678,
            timeZone: "America/Los_Angeles"
        };

        saveLocation(location);

        expect(loadSavedLocation()).toEqual(location);
    });
});

describe("Location Validation", () => {

    it("returns a valid normalized location", () => {
        const location = {
            latitude: 34.2257,
            longitude: -117.1890,
            timeZone: "America/Los_Angeles",
            extraProperty: "unnecessary"
        };

        expect(validateLocation(location)).toEqual({
            latitude: 34.2257,
            longitude: -117.1890,
            timeZone: "America/Los_Angeles"
        });
    });

    it.each([
        null,
        {},
        { latitude: NaN, longitude: 0, timeZone: "UTC" },
        { latitude: 0, longitude: Infinity, timeZone: "UTC" },
        { latitude: 0, longitude: 0, timeZone: "" },
        { latitude: 0, longitude: 0, timeZone: "Invalid/Zone" }
    ])("rejects invalid location: %j", location => {
        expect(() => validateLocation(location)).toThrow();
    });
});