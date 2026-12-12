// Static data for Crew. No backend, no database — this file is the
// entire "source of truth" for the app. Edit it directly to change
// the team or the schedule.

export const employees = [
  { id: "amina", name: "Amina Haddad", role: "Lead", hourlyRate: 22 },
  { id: "noah", name: "Noah Becker", role: "Regular", hourlyRate: 16 },
  { id: "priya", name: "Priya Shah", role: "Lead", hourlyRate: 24 },
  { id: "leo", name: "Leo Martins", role: "Regular", hourlyRate: 15 },
  { id: "sara", name: "Sara Nilsson", role: "Regular", hourlyRate: 17 }
];

// Shifts on purpose cover the interesting cases: a plain weekday shift,
// an overtime shift, a weekend shift, and a Lead-bonus shift — so the
// pay calculator has real cases to run against.
export const shifts = [
  { id: "s1", employeeId: "amina", date: "2026-12-07", startTime: "09:00", endTime: "17:00" }, // Mon, Lead, 8h
  { id: "s2", employeeId: "noah", date: "2026-12-08", startTime: "09:00", endTime: "17:00" },  // Tue, 8h
  { id: "s3", employeeId: "noah", date: "2026-12-09", startTime: "08:00", endTime: "18:00" },  // Wed, 10h (overtime)
  { id: "s4", employeeId: "priya", date: "2026-12-13", startTime: "10:00", endTime: "18:00" }, // Sun, Lead, weekend
  { id: "s5", employeeId: "leo", date: "2026-12-10", startTime: "09:00", endTime: "17:00" },   // Thu, 8h
  { id: "s6", employeeId: "sara", date: "2026-12-12", startTime: "09:00", endTime: "15:00" }   // Sat, weekend, 6h
];
