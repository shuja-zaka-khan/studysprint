import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddCardForm } from "@/components/AddCardForm";
import { CardList } from "@/components/CardList";
import { DeleteDeckButton } from "@/components/DeleteDeckButton";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6">
      <Link href="/" className="text-sm text-neutral-600 hover:underline">
        ← All decks
      </Link>
      <Suspense fallback={<p className="text-neutral-600">Loading deck…</p>}>
        <DeckDetail params={params} />
      </Suspense>
    </main>
  );
}

async function DeckDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(deck.id);

  return (
    <>
      <h1 className="text-3xl font-bold break-words">{deck.name}</h1>
      {cards.length > 0 ? (
        <Link
          href={`/decks/${deck.id}/study`}
          className="self-start rounded bg-neutral-900 px-4 py-2 text-white"
        >
          Study
        </Link>
      ) : (
        <div className="flex flex-col gap-1">
          <button
            type="button"
            disabled
            aria-describedby="study-hint"
            className="self-start rounded bg-neutral-900 px-4 py-2 text-white opacity-50"
          >
            Study
          </button>
          <p id="study-hint" className="text-sm text-neutral-600">
            Add a card to start studying
          </p>
        </div>
      )}
      <AddCardForm deckId={deck.id} />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">
          Cards <span className="text-neutral-500">({cards.length})</span>
        </h2>
        <CardList cards={cards} />
      </section>
      <section className="mt-6 border-t border-neutral-200 pt-6">
        <DeleteDeckButton deckId={deck.id} cardCount={cards.length} />
      </section>
    </>
  );
}
