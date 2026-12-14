"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useReducer, useState, useTransition } from "react";
import { answerCardAction } from "@/app/actions";
import { initSession, isDone, sessionReducer } from "@/lib/study-session";

export type StudyCard = { id: string; front: string; back: string; box: number };

type Props = { deckId: string; cards: StudyCard[] }; // already in Leitner order

export function StudySession({ deckId, cards }: Props) {
  const router = useRouter();
  const [state, dispatch] = useReducer(sessionReducer, cards.length, initSession);
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  if (isDone(state)) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">
          Session complete: {state.gotIt} got it, {state.missed} missed
        </h2>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => router.refresh()} // new server render = fresh, re-sorted session
            className="rounded bg-neutral-900 px-4 py-2 text-white"
          >
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className="rounded border border-neutral-300 px-4 py-2">
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const card = cards[state.index];

  function answer(correct: boolean) {
    setError(null);
    startSaving(async () => {
      const result = await answerCardAction(card.id, correct);
      if (result.ok) dispatch({ type: "answer", correct });
      else setError(result.error);
    });
  }

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-neutral-600">
        Card {state.index + 1} of {state.total} · Box {card.box}
      </p>
      <div className="flex min-h-40 flex-col gap-3 rounded border border-neutral-300 p-6">
        <p className="text-xl break-words">{card.front}</p>
        {state.revealed && (
          <p className="border-t border-neutral-200 pt-3 text-xl break-words">{card.back}</p>
        )}
      </div>
      {!state.revealed ? (
        <button
          type="button"
          onClick={() => dispatch({ type: "reveal" })}
          className="self-start rounded bg-neutral-900 px-4 py-2 text-white"
        >
          Show answer
        </button>
      ) : (
        <div className="flex gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className="rounded bg-green-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Got it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Missed it
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </section>
  );
}
