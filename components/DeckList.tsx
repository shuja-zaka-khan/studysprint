import Link from "next/link";
import { listDecks } from "@/lib/decks";

function cardLabel(count: number) {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}

export async function DeckList() {
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className="text-neutral-600">No decks yet. Create your first one above.</p>;
  }

  return (
    <ul className="divide-y divide-neutral-200 rounded border border-neutral-200">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="flex items-center justify-between px-4 py-3 hover:bg-neutral-50"
          >
            <span className="font-medium break-words">{deck.name}</span>
            <span className="text-sm text-neutral-600">{cardLabel(deck.cardCount)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
