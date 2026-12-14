import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddCardForm } from "@/components/AddCardForm";
import { BackLink } from "@/components/BackLink";
import { CardList } from "@/components/CardList";
import { DeleteDeckButton } from "@/components/DeleteDeckButton";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-5 py-8 sm:py-12">
      <BackLink href="/">All decks</BackLink>
      <Suspense fallback={<p className="text-pencil">Loading deck…</p>}>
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
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <h1 className="font-serif text-4xl font-semibold tracking-tight break-words">
          {deck.name}
        </h1>
        {cards.length > 0 ? (
          <Link href={`/decks/${deck.id}/study`} className="btn btn-primary shrink-0">
            Study
          </Link>
        ) : (
          <div className="flex flex-col gap-1 sm:items-end">
            <button type="button" disabled aria-describedby="study-hint" className="btn btn-primary">
              Study
            </button>
            <p id="study-hint" className="text-sm text-pencil">
              Add a card to start studying
            </p>
          </div>
        )}
      </header>
      <AddCardForm deckId={deck.id} />
      <section className="flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold">
          Cards <span className="text-pencil">({cards.length})</span>
        </h2>
        <CardList cards={cards} />
      </section>
      <section className="border-t border-ink/10 pt-8">
        <DeleteDeckButton deckId={deck.id} cardCount={cards.length} />
      </section>
    </>
  );
}
