import test from "node:test";
import assert from "node:assert/strict";

import { analyzeFrequencyBands, chooseVisualMood } from "../src/audioProfile.js";

function spectrum({ bass = 0, mids = 0, highs = 0 }) {
  const values = new Uint8Array(256);
  values.fill(Math.round(bass * 255), 0, 28);
  values.fill(Math.round(mids * 255), 28, 140);
  values.fill(Math.round(highs * 255), 140);
  return values;
}

test("bass-heavy audio selects sweep-driven energy", () => {
  const bands = analyzeFrequencyBands(spectrum({ bass: 0.9, mids: 0.25, highs: 0.18 }));
  assert.equal(chooseVisualMood(bands), "pulse");
});

test("bright treble audio selects prism motion", () => {
  const bands = analyzeFrequencyBands(spectrum({ bass: 0.16, mids: 0.24, highs: 0.88 }));
  assert.equal(chooseVisualMood(bands), "spark");
});

test("balanced audio selects aurora motion", () => {
  const bands = analyzeFrequencyBands(spectrum({ bass: 0.38, mids: 0.48, highs: 0.42 }));
  assert.equal(chooseVisualMood(bands), "flow");
});
