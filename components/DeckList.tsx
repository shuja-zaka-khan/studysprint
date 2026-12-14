import Link from "next/link";
import { listDecks } from "@/lib/decks";

function cardLabel(count: number) {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}

export async function DeckList() {
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className="text-pencil">No decks yet. Create your first one above.</p>;
  }

  return (
    <ul className="overflow-hidden rounded-xl border border-ink/10 bg-stock">
      {decks.map((deck) => (
        <li key={deck.id} className="border-b border-ink/10 last:border-b-0">
          <Link
            href={`/decks/${deck.id}`}
            className="flex min-h-14 items-center justify-between gap-4 px-5 py-3 hover:bg-paper"
          >
            <span className="font-serif text-lg break-words">{deck.name}</span>
            <span className="shrink-0 text-sm text-pencil">{cardLabel(deck.cardCount)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
