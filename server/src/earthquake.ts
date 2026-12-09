import type { Earthquake, GeoJsonObject } from "./types.ts";

export function toEarthquake(feature: GeoJsonObject): Earthquake {
    return {
        id: feature.id,
        magnitude: feature.properties.mag,
        place: feature.properties.place,
        time: feature.properties.time,
        url: feature.properties.url
    }
}