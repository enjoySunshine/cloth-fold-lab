const test = require("node:test");
const assert = require("node:assert/strict");
const { unkinkPolygon } = require("../index.js");
const { polygon } = require("@turf/helpers");

test("a crossed cloth becomes two pieces and keeps the name", () => {
  const cloth = polygon([[[0, 0], [2, 2], [0, 2], [2, 0], [0, 0]]], { name: "swatch" });
  const pieces = unkinkPolygon(cloth);
  assert.equal(pieces.type, "FeatureCollection");
  assert.equal(pieces.features.length, 2);
  assert.equal(pieces.features[0].properties.name, "swatch");
  assert.equal(pieces.features[1].properties.name, "swatch");
  assert.equal(pieces.features[0].geometry.coordinates[0][1][0], 1);
  assert.equal(pieces.features[0].geometry.coordinates[0][1][1], 1);
  assert.equal(cloth.geometry.coordinates[0][0][0], 0);
  assert.equal(cloth.properties.name, "swatch");
});

test("a plain triangle stays one piece", () => {
  const cloth = polygon([[[0, 0], [3, 0], [0, 4], [0, 0]]], { name: "swatch" });
  const pieces = unkinkPolygon(cloth);
  assert.equal(pieces.features.length, 1);
  assert.equal(pieces.features[0].geometry.coordinates[0][2][1], 4);
  assert.equal(pieces.features[0].properties.name, "swatch");
});
