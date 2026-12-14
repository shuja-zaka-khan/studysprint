import { BoxMeter } from "@/components/BoxMeter";
import type { Card } from "@/lib/cards";

export function CardList({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return <p className="text-pencil">No cards yet. Add your first one above.</p>;
  }

  return (
    <ul className="overflow-hidden rounded-xl border border-ink/10 bg-stock">
      {cards.map((card) => (
        <li
          key={card.id}
          className="flex flex-col gap-2 border-b border-ink/10 px-5 py-3.5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
        >
          <span className="font-serif text-lg break-words">{card.front}</span>
          <span className="shrink-0">
            <BoxMeter box={card.box} />
          </span>
        </li>
      ))}
    </ul>
  );
}
