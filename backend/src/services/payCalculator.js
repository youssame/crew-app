// payCalculator.js
//
// This file calculates how much a shift is worth. It has been touched by
// several people over time, each adding one more rule on top of the last,
// and nobody currently on the project fully trusts it. Test coverage is
// thin -- see payCalculator.test.js -- and that is deliberate for this
// training repo: this is the "legacy module" for Part 8 (Legacy and
// Existing Codebases).
//
// Known quirks, none of them documented anywhere else:
//   - Weekend shifts get a 1.5x multiplier, applied AFTER overtime, not before.
//   - Overtime only kicks in past 8 hours in a single shift (not per week).
//   - Pay is rounded to the nearest 0.5 currency unit, always rounding up,
//     because Finance's old spreadsheet did it that way and client invoices
//     still have to match it.
//   - Leads (role === "Lead") get a flat 10% bonus on top of everything else.

function isWeekend(dateStr) {
  const day = new Date(dateStr + "T00:00:00").getDay();
  return day === 0 || day === 6;
}

function roundUpToHalf(value) {
  return Math.ceil(value * 2) / 2;
}

export function calculateShiftPay(shift, employee) {
  const hours = shift.endHour - shift.startHour;
  const regularHours = Math.min(hours, 8);
  const overtimeHours = Math.max(hours - 8, 0);

  let pay = regularHours * employee.hourlyRate + overtimeHours * employee.hourlyRate * 1.5;

  if (isWeekend(shift.date)) {
    pay = pay * 1.5;
  }

  if (employee.role === "Lead") {
    pay = pay * 1.1;
  }

  return roundUpToHalf(pay);
}
