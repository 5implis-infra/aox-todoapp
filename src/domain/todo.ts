// Modelo Todo (ADR 0002). Sem I/O, sem Date e sem fuso.

export interface Todo {
  id: string;
  title: string;
  description: string;
  /** `null` ou uma data de calendário real em `yyyy-mm-dd`. */
  dueDate: string | null;
  done: boolean;
}

export type TodoFilter = "all" | "open" | "done";

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

/** Data de calendário real em `yyyy-mm-dd`, validada por aritmética (sem `Date`). */
export function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = ISO_DATE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return false;
  return day >= 1 && day <= daysInMonth(year, month);
}

export function isTodo(value: unknown): value is Todo {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    v.id !== "" &&
    typeof v.title === "string" &&
    typeof v.description === "string" &&
    (v.dueDate === null || isIsoDate(v.dueDate)) &&
    typeof v.done === "boolean"
  );
}
