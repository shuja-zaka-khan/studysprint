"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "@/app/actions";

const initialState: CreateDeckState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2" noValidate>
      <label htmlFor="deck-name" className="font-bold">
        New deck
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          defaultValue={state.name ?? ""}
          placeholder="e.g. Biology"
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className="field sm:flex-1"
        />
        <button type="submit" disabled={pending} className="btn btn-primary">
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className="field-error">
          {state.error}
        </p>
      )}
    </form>
  );
}
