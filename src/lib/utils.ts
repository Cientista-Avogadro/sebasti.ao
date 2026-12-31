import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Counts both the start and the end month, so the portfolio shows the same
 * duration as LinkedIn (Jan to Dec is one year, not eleven months).
 */
export function calculateDuration(startDate: string, endDate: string | null): { years: number; months: number } {
  const start = new Date(startDate + "-01");
  const end = endDate ? new Date(endDate + "-01") : new Date();

  const totalMonths = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1;

  return { years: Math.floor(totalMonths / 12), months: totalMonths % 12 };
}
