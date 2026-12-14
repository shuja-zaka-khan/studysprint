"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "@/app/actions";

const initialState: CreateDeckState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2" noValidate>
      <label htmlFor="deck-name" className="text-sm font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.name ?? ""}
          placeholder="e.g. Biology"
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className="flex-1 rounded border border-neutral-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-neutral-900 px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
