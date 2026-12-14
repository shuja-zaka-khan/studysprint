"use client";

import { useReducer, useState, useTransition } from "react";
import { deleteDeckAction } from "@/app/actions";
import { confirmReducer, initialConfirm } from "@/lib/delete-confirm";

type Props = { deckId: string; cardCount: number };

export function DeleteDeckButton({ deckId, cardCount }: Props) {
  const [state, dispatch] = useReducer(confirmReducer, initialConfirm);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function confirmDelete() {
    setError(null);
    dispatch("confirm");
    startTransition(async () => {
      const result = await deleteDeckAction(deckId); // redirects to "/" on success
      if (result?.error) {
        setError(result.error);
        dispatch("failed");
      }
    });
  }

  if (state === "idle") {
    return (
      <button
        type="button"
        onClick={() => dispatch("request")}
        className="self-start rounded border border-red-700 px-4 py-2 text-red-700"
      >
        Delete deck
      </button>
    );
  }

  const deleting = state === "deleting";
  const cards = `${cardCount} ${cardCount === 1 ? "card" : "cards"}`;

  return (
    <div role="alertdialog" aria-labelledby="delete-question" className="flex flex-col gap-3">
      <p id="delete-question" className="font-medium">
        Are you sure? This deletes the deck and all {cards}.
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={confirmDelete}
          disabled={deleting}
          className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50"
        >
          {deleting ? "Deleting…" : "Yes, delete"}
        </button>
        <button
          type="button"
          onClick={() => dispatch("cancel")}
          disabled={deleting}
          className="rounded border border-neutral-300 px-4 py-2 disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
