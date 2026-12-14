import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StudySession } from "@/components/StudySession";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { orderForStudy } from "@/lib/leitner";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6">
      <Suspense fallback={<p className="text-neutral-600">Loading cards…</p>}>
        <Study params={params} />
      </Suspense>
    </main>
  );
}

async function Study({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = orderForStudy(await listCards(deck.id)); // order fixed once per session

  return (
    <>
      <Link href={`/decks/${deck.id}`} className="text-sm text-neutral-600 hover:underline">
        ← {deck.name}
      </Link>
      <h1 className="text-3xl font-bold break-words">Study: {deck.name}</h1>
      {cards.length === 0 ? (
        <p className="text-neutral-600">Add a card to start studying.</p>
      ) : (
        <StudySession
          // New key per request: every visit or "Study again" starts a fresh session,
          // even though Next keeps recently visited pages mounted.
          key={crypto.randomUUID()}
          deckId={deck.id}
          cards={cards.map(({ id, front, back, box }) => ({ id, front, back, box }))}
        />
      )}
    </>
  );
}
