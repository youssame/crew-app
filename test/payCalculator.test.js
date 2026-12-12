import { test } from "node:test";
import assert from "node:assert/strict";
import { calculatePay } from "../src/payCalculator.js";

// This is the ONLY test for payCalculator.js on purpose — it covers the
// plain weekday case and nothing else. No overtime, no weekend, no Lead
// bonus, no rounding edge case. That's the gap the Legacy exercise (e8
// in the facilitator guide) asks you to notice and fix before trusting
// an AI-generated change to this file.

test("a plain 8-hour weekday shift for a Regular employee", () => {
  const employee = { id: "x", name: "Test Employee", role: "Regular", hourlyRate: 16 };
  const shift = { id: "t1", employeeId: "x", date: "2026-12-08", startTime: "09:00", endTime: "17:00" }; // Tuesday
  assert.equal(calculatePay(employee, shift), 128);
});
