import { Suspense } from "react";
import { CreateDeckForm } from "@/components/CreateDeckForm";
import { DeckList } from "@/components/DeckList";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-6">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Your decks</h2>
        <Suspense fallback={<p className="text-neutral-600">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
