// Deliberately thin coverage -- this is the point of the exercise in
// Part 8. Only the simplest weekday case is pinned down. Weekend
// multiplier order, overtime stacking, and the Lead bonus are all
// untested, which is exactly the situation a real legacy module is often
// found in.

import test from "node:test";
import assert from "node:assert/strict";
import { calculateShiftPay } from "../src/services/payCalculator.js";

test("a plain 8-hour weekday shift pays hours * rate", () => {
  const shift = { date: "2026-12-08", startHour: 9, endHour: 17 }; // Tuesday
  const employee = { role: "Technician", hourlyRate: 20 };
  assert.equal(calculateShiftPay(shift, employee), 160);
});
