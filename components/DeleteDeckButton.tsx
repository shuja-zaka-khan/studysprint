"use client";

import { unstable_rethrow } from "next/navigation";
import { useReducer, useState, useTransition } from "react";
import { deleteDeckAction } from "@/app/actions";
import { confirmReducer, initialConfirm } from "@/lib/delete-confirm";
import { cardCountLabel } from "@/lib/format";

type Props = { deckId: string; cardCount: number };

export function DeleteDeckButton({ deckId, cardCount }: Props) {
  const [state, dispatch] = useReducer(confirmReducer, initialConfirm);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function confirmDelete() {
    setError(null);
    dispatch("confirm");
    startTransition(async () => {
      let message: string | undefined;
      try {
        const result = await deleteDeckAction(deckId); // redirects to "/" on success
        message = result?.error;
      } catch (err) {
        unstable_rethrow(err); // a redirect means success: let Next.js navigate
        message = "Something went wrong. Please try again.";
      }
      if (message) {
        setError(message);
        dispatch("failed");
      }
    });
  }

  if (state === "idle") {
    return (
      <button type="button" onClick={() => dispatch("request")} className="btn btn-danger">
        Delete deck
      </button>
    );
  }

  const deleting = state === "deleting";
  const cards = cardCountLabel(cardCount);

  return (
    <div
      role="alertdialog"
      aria-labelledby="delete-question"
      className="flex flex-col gap-4 rounded-xl border border-danger/40 bg-stock p-5"
    >
      <p id="delete-question" className="font-bold">
        Are you sure? This deletes the deck and all {cards}.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:flex">
        <button
          type="button"
          onClick={confirmDelete}
          disabled={deleting}
          className="btn btn-danger-solid"
        >
          {deleting ? "Deleting…" : "Yes, delete"}
        </button>
        <button
          type="button"
          onClick={() => dispatch("cancel")}
          disabled={deleting}
          className="btn btn-quiet"
        >
          Cancel
        </button>
      </div>
      {error && (
        <p role="alert" className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
