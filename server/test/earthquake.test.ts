import { describe, test } from "node:test";
import { toEarthquake } from "../src/earthquake.ts";
import assert from "node:assert/strict";

describe("toEarthquake", () => {
  test("maps a USGS feature to an Earthquake", () => {
    // Arrange
    const feature = {
      type: "Feature",
      id: "test123",
      properties: {
        mag: 4.5,
        place: "87 km SSE of Hihifo, Tonga",
        time: 1796750524530,
        url: "https://earthquake.usgs.gov/earthquakes/eventpage/test123",
        tz: null,
        felt: 12,
      },
    };

    // Act :
    const result = toEarthquake(feature);

    // Assert :

    assert.deepEqual(result, {
      id: "test123",
      magnitude: 4.5,
      place: "87 km SSE of Hihifo, Tonga",
      time: 1796750524530,
      url: "https://earthquake.usgs.gov/earthquakes/eventpage/test123",
    });
  });

  test("keeps magnitude and place as null when USGS has no value", () => {
    // Arrange
    const feature = {
      type: "Feature",
      id: "test123",
      properties: {
        mag: null,
        place: null,
        time: 1796750524530,
        url: "https://earthquake.usgs.gov/earthquakes/eventpage/test123",
        tz: null,
        felt: 12,
      },
    };

    // Act :
    const result = toEarthquake(feature);

    // Assert :
    assert.equal(result.id, feature.id);
    assert.equal(result.magnitude, feature.properties.mag);
    assert.equal(result.magnitude, null);
    assert.equal(result.place, feature.properties.place);
    assert.equal(result.place, null);
    assert.equal(result.time, feature.properties.time);
    assert.equal(result.url, feature.properties.url);
  });
});
