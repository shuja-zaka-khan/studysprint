/** "0 cards", "1 card", "2 cards". */
export function cardCountLabel(count: number): string {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}
