/**
 * Calculates the next available appointment slot based on:
 * - Current date/time
 * - Clinic hours: Mon–Sat 9AM–8PM, Sun 10AM–2PM
 * - 30-min buffer from current time
 */

interface NextSlot {
  label: string;   // "Today", "Tomorrow", "Monday" etc.
  time: string;    // "9:00 AM"
}

// All possible slots as minutes from midnight
const WEEKDAY_SLOTS = [
  600, 630, 660, 690, 720, 750,   // 10:00 AM–12:30 PM
  840, 870, 900, 930, 960, 990,   // 2:00–4:30 PM
  1020, 1050, 1080, 1110, 1140, 1170, // 5:00–7:30 PM
];

const SUNDAY_SLOTS = [
  600, 630, 660, 690, 720, 750,   // 10:00 AM–12:30 PM
  780, 810,                        // 1:00–1:30 PM (last slot at 1:30 PM → closes 2PM)
];

function minutesToLabel(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h >= 12 ? "PM" : "AM";
  const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${hour}:${m.toString().padStart(2, "0")} ${period}`;
}

function getSlotsForDay(dayOfWeek: number): number[] {
  return dayOfWeek === 0 ? SUNDAY_SLOTS : WEEKDAY_SLOTS;
}

function getDayLabel(date: Date, referenceDate: Date): string {
  const daysDiff = Math.round(
    (date.setHours(0, 0, 0, 0) - new Date(referenceDate).setHours(0, 0, 0, 0)) / 86400000
  );
  if (daysDiff === 0) return "Today";
  if (daysDiff === 1) return "Tomorrow";
  return date.toLocaleDateString("en-IN", { weekday: "long" });
}

export function getNextAvailableSlot(): NextSlot {
  const now = new Date();
  const currentMins = now.getHours() * 60 + now.getMinutes();
  const BUFFER = 30; // require 30 mins ahead

  // Try today + next 6 days
  for (let daysAhead = 0; daysAhead < 7; daysAhead++) {
    const targetDate = new Date(now);
    targetDate.setDate(now.getDate() + daysAhead);
    const dayOfWeek = targetDate.getDay(); // 0=Sun, 6=Sat

    const slots = getSlotsForDay(dayOfWeek);

    for (const slotMins of slots) {
      // For today, only show slots that are at least BUFFER mins away
      if (daysAhead === 0 && slotMins <= currentMins + BUFFER) continue;

      return {
        label: getDayLabel(targetDate, now),
        time: minutesToLabel(slotMins),
      };
    }
  }

  // Fallback (shouldn't reach here)
  return { label: "Monday", time: "9:00 AM" };
}
