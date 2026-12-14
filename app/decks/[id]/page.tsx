import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getDeck } from "@/lib/decks";

// Placeholder deck page for ticket 01; cards arrive in ticket 03.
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

  return (
    <>
      <h1 className="text-3xl font-bold break-words">{deck.name}</h1>
      <p className="text-neutral-600">Cards are coming in the next ticket.</p>
    </>
  );
}
