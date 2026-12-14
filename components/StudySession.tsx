"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useReducer, useRef, useState, useTransition } from "react";
import { answerCardAction } from "@/app/actions";
import { BoxMeter } from "@/components/BoxMeter";
import { FlashCard } from "@/components/FlashCard";
import { initSession, isDone, sessionReducer } from "@/lib/study-session";

export type StudyCard = { id: string; front: string; back: string; box: number };

type Props = { deckId: string; cards: StudyCard[] }; // already in Leitner order

const Check = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4">
    <path d="m3 8.5 3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);
const Again = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4">
    <path d="M3.5 8a4.5 4.5 0 1 0 1.4-3.3M3.5 2.5v2.6h2.6" fill="none" stroke="currentColor" strokeWidth="1.75" />
  </svg>
);

export function StudySession({ deckId, cards }: Props) {
  const router = useRouter();
  const [state, dispatch] = useReducer(sessionReducer, cards.length, initSession);
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
  const showRef = useRef<HTMLButtonElement>(null);
  const gotRef = useRef<HTMLButtonElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);
  const done = isDone(state);

  // Keep keyboard focus on the next useful element as the buttons swap out.
  useEffect(() => {
    if (!interacted.current) return;
    if (done) doneRef.current?.focus();
    else (state.revealed ? gotRef : showRef).current?.focus();
  }, [done, state.revealed, state.index]);

  if (done) {
    return (
      <section className="flex flex-col gap-6 rounded-xl border border-ink/10 bg-stock p-6 sm:p-8">
        <h2 ref={doneRef} tabIndex={-1} className="font-serif text-2xl font-semibold outline-none sm:text-3xl">
          Session complete: {state.gotIt} got it, {state.missed} missed
        </h2>
        <div className="grid gap-3 sm:flex">
          <button type="button" onClick={() => router.refresh()} className="btn btn-primary">
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className="btn btn-quiet">
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const card = cards[state.index];

  function reveal() {
    interacted.current = true;
    dispatch({ type: "reveal" });
  }

  function answer(correct: boolean) {
    setError(null);
    startSaving(async () => {
      try {
        const result = await answerCardAction(card.id, correct);
        if (result.ok) dispatch({ type: "answer", correct });
        else setError(result.error);
      } catch {
        // Network failure: keep the session and let the student retry.
        setError("Something went wrong. Please try again.");
      }
    });
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-pencil">
          Card {state.index + 1} of {state.total}
        </p>
        <BoxMeter box={card.box} />
      </div>
      <FlashCard key={card.id} front={card.front} back={card.back} flipped={state.revealed} />
      {!state.revealed ? (
        <button ref={showRef} type="button" onClick={reveal} className="btn btn-primary min-h-12 w-full">
          Show answer
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <button
            ref={gotRef}
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className="btn btn-primary min-h-12"
          >
            <Check /> Got it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className="btn btn-quiet min-h-12"
          >
            <Again /> Missed it
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="field-error">
          {error}
        </p>
      )}
    </section>
  );
}
