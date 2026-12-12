// payCalculator.js
//
// This is Crew's "legacy" module: the pay rules below have grown one
// business request at a time over the years, nobody fully owns them
// anymore, and test coverage is thin on purpose (see test/payCalculator.test.js
// — it only covers the plain weekday case). That's the point: this is
// the file the Legacy exercise asks you to change carefully.

/** Hours worked in a shift, from its start/end time ("HH:MM" strings). */
export function calculateShiftHours(shift) {
  const [startHour, startMin] = shift.startTime.split(":").map(Number);
  const [endHour, endMin] = shift.endTime.split(":").map(Number);
  return (endHour + endMin / 60) - (startHour + startMin / 60);
}

/** True if the shift's date falls on a Saturday or Sunday. */
export function isWeekend(dateStr) {
  const day = new Date(`${dateStr}T00:00:00`).getDay();
  return day === 0 || day === 6;
}

/**
 * Legacy rounding rule: pay always rounds UP to the nearest $0.50.
 * Nobody remembers why it's "up" and not "to nearest" — it's been this
 * way since before anyone currently on the team joined.
 */
export function roundUpToHalf(amount) {
  return Math.ceil(amount * 2) / 2;
}

/**
 * Computes pay for one employee's shift.
 *
 * Rules, in order:
 *  1. Hours beyond 8 in a single shift are paid at 1.5x (overtime).
 *  2. A shift on a Saturday or Sunday gets a 10% bonus on top.
 *  3. A Lead gets a further 15% bonus on top of everything.
 *  4. The final amount always rounds up to the nearest $0.50.
 */
export function calculatePay(employee, shift) {
  const hours = calculateShiftHours(shift);
  const regularHours = Math.min(hours, 8);
  const overtimeHours = Math.max(hours - 8, 0);

  let pay = regularHours * employee.hourlyRate + overtimeHours * employee.hourlyRate * 1.5;

  if (isWeekend(shift.date)) {
    pay *= 1.1;
  }
  if (employee.role === "Lead") {
    pay *= 1.15;
  }

  return roundUpToHalf(pay);
}
