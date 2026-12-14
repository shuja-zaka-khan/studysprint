import type { Card } from "@/lib/cards";

export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return <p className="text-neutral-600">No cards yet. Add your first one above.</p>;
  }

  return (
    <ul className="divide-y divide-neutral-200 rounded border border-neutral-200">
      {cards.map((card) => (
        <li key={card.id} className="flex items-start justify-between gap-4 px-4 py-3">
          <span className="break-words">{card.front}</span>
          <span className="shrink-0 rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700">
            Box {card.box}
          </span>
        </li>
      ))}
    </ul>
  );
}
