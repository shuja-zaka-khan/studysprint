// Leitner box rules (PRD section 5). Pure functions; no I/O.

export const MIN_BOX = 1;
export const MAX_BOX = 5;

/** Correct: up one box, capped at 5. Wrong: back to box 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

type Orderable = { id: string; box: number; created_at: string };

/** Study order: box ascending, then oldest first, then id. Returns a new array. */
export function orderForStudy<T extends Orderable>(cards: readonly T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      Date.parse(a.created_at) - Date.parse(b.created_at) ||
      a.id.localeCompare(b.id),
  );
}
