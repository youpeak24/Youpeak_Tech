const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000
const pad = (n) => String(n).padStart(2, '0')

/**
 * Current time at the Bangalore office and whether it is open (Monday to Saturday, 9:00 to 18:00).
 * India has one time zone and no daylight saving, so a fixed offset is exact. It also avoids creating an
 * Intl formatter during page load, which is slow on phones.
 */
export function officeNow(date = new Date()) {
  const ist = new Date(date.getTime() + IST_OFFSET_MS)
  const hour = ist.getUTCHours()
  return { time: `${pad(hour)}:${pad(ist.getUTCMinutes())}`, open: ist.getUTCDay() !== 0 && hour >= 9 && hour < 18 }
}
