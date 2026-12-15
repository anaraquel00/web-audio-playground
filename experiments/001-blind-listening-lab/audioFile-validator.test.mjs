
import test from "node:test";
import assert from "node:assert/strict";
import { validateAudioFile } from "./audioFile-validator.js";

const testCases = [
    ["A01 - Undefined", undefined, false],
    ["A02 - Null", null, false],
    ["A03 - Invalid object", "audio", false],
    ["A04 - Missing size", {}, false],
    ["A05 - String size", { size: "1024" }, false],
    ["A06 - Empty file", { size: 0 }, false],
    ["A07 - Negative size", { size: -100 }, false],
    ["A08 - NaN", { size: NaN }, false],
    ["A09 - Infinity", { size: Infinity }, false],
    ["A10 - Decimal size", { size: 10.5 }, false],
    ["A11 - Minimum size", { size: 1 }, true],
    ["A12 - Valid size", { size: 1048576 }, true],
    ["A13 - Maximum size", { size: 33554432 }, true],
    ["A14 - Oversized file", { size: 33554433 }, false]
];

for (const [name, input, expected] of testCases) {
    test(name, () => {
        assert.strictEqual(
            validateAudioFile(input),
            expected
        );
    });
}

test("A15 - Original object preservation", () => {
    const file = {
        name: "synthetic.wav",
        size: 1024,
        type: "audio/wav"
    };

    const original = { ...file };

    validateAudioFile(file);

    assert.deepStrictEqual(file, original);
});
