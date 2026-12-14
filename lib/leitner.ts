// Leitner box rules (PRD section 5). Pure functions; no I/O.

export const MIN_BOX = 1;
export const MAX_BOX = 5;

/** Correct: up one box, capped at 5. Wrong: back to box 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

type Orderable = { id: string; box: number; created_at: string };

/** Timestamp in microseconds: Postgres keeps microseconds, Date.parse stops at milliseconds. */
function toMicros(timestamp: string): number {
  const fraction = /\.(\d+)/.exec(timestamp)?.[1] ?? "";
  const extraMicros = Number(fraction.padEnd(6, "0").slice(3, 6));
  return Date.parse(timestamp) * 1000 + extraMicros;
}

/** Study order: box ascending, then oldest first, then id. Returns a new array. */
export function orderForStudy<T extends Orderable>(cards: readonly T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      toMicros(a.created_at) - toMicros(b.created_at) ||
      a.id.localeCompare(b.id),
  );
}
