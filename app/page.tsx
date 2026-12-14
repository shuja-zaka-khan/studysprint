import { Suspense } from "react";
import { CreateDeckForm } from "@/components/CreateDeckForm";
import { DeckList } from "@/components/DeckList";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-5 py-10 sm:py-16">
      <header className="flex flex-col gap-2">
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">StudySprint</h1>
        <p className="max-w-prose text-lg text-pencil">
          Flashcards sorted by how well you know them. Cards you miss come back first.
        </p>
      </header>
      <CreateDeckForm />
      <section className="flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold">Your decks</h2>
        <Suspense fallback={<p className="text-pencil">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
