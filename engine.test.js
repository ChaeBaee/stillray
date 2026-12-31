import test from "node:test";
import assert from "node:assert/strict";
import * as core from "./engine.js";
test("near intersection", () =>
  assert.equal(core.hit([0, 0, 3], [0, 0, -1], [0, 0, 0], 1), 2));
test("behind camera", () =>
  assert.equal(core.hit([0, 0, 3], [0, 0, 1], [0, 0, 0], 1), Infinity));
test("colors in range", () => {
  for (let i = 0; i < 3; i++)
    assert.ok(
      core
        .scene(
          i,
          50,
          0.5,
        )(0, 0)
        .every((x) => x >= 0 && x <= 255),
    );
});
