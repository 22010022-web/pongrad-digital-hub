/**
 * Automatic Thai Buddhist Era (พ.ศ.), School Age, and Thai Academic Year utilities.
 * Always computes against Asia/Bangkok time so SSR and Client stay in sync.
 *
 * Founding date of Wat Pongrad (Pakhunwittayakarn) School:
 * 17 January B.E. 2467 (1924 CE)
 */

const FOUNDING_YEAR_BE = 2467;
const FOUNDING_MONTH = 1; // January
const FOUNDING_DAY = 17;

interface ThaiDateParts {
  yearAD: number;
  yearBE: number;
  month: number; // 1-12
  day: number; // 1-31
}

export function getThaiDateParts(now: Date = new Date()): ThaiDateParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });
  const parts = formatter.formatToParts(now);
  const yearAD = Number(parts.find((p) => p.type === "year")?.value || now.getFullYear());
  const month = Number(parts.find((p) => p.type === "month")?.value || now.getMonth() + 1);
  const day = Number(parts.find((p) => p.type === "day")?.value || now.getDate());

  return {
    yearAD,
    yearBE: yearAD + 543,
    month,
    day,
  };
}

/**
 * Current Buddhist Era year in Thailand (e.g. 2569 -> 2570 on Jan 1).
 */
export function getCurrentBuddhistYear(now: Date = new Date()): number {
  return getThaiDateParts(now).yearBE;
}

/**
 * Exact school age in years, incrementing automatically every 17 January.
 * e.g. 17 Dec 2569 -> 102, 17 Jan 2570 -> 103, 17 Jan 2571 -> 104 ...
 */
export function getSchoolAgeYears(now: Date = new Date()): number {
  const { yearBE, month, day } = getThaiDateParts(now);
  const hasPassedAnniversary =
    month > FOUNDING_MONTH || (month === FOUNDING_MONTH && day >= FOUNDING_DAY);
  return Math.max(1, yearBE - FOUNDING_YEAR_BE - (hasPassedAnniversary ? 0 : 1));
}

/**
 * Current Thai OBEC Academic Year (ปีการศึกษา).
 * New academic year starts in May (month >= 5).
 * e.g. May 2569 – Apr 2570 => "2569", May 2570 – Apr 2571 => "2570".
 */
export function getCurrentAcademicYearBE(now: Date = new Date()): string {
  const { yearBE, month } = getThaiDateParts(now);
  return String(month >= 5 ? yearBE : yearBE - 1);
}

/**
 * Resolve stored academic_year setting.
 * If empty or "auto", automatically returns the current Thai academic year.
 */
export function resolveAcademicYear(
  storedValue?: string | null,
  now: Date = new Date()
): string {
  const trimmed = (storedValue || "").trim();
  if (!trimmed || trimmed.toLowerCase() === "auto") {
    return getCurrentAcademicYearBE(now);
  }
  return trimmed;
}
