"use client";

import { useActionState } from "react";
import { createCardAction, type CreateCardState } from "@/app/actions";

const initialState: CreateCardState = {};

type FieldProps = {
  name: "front" | "back";
  label: string;
  placeholder: string;
  defaultValue?: string;
  error?: string;
};

function Field({ name, label, placeholder, defaultValue, error }: FieldProps) {
  const id = `card-${name}`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={2}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="rounded border border-neutral-300 px-3 py-2"
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    createCardAction.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3" noValidate>
      <h2 className="text-xl font-semibold">Add a card</h2>
      <Field
        name="front"
        label="Front (question)"
        placeholder="e.g. What is the powerhouse of the cell?"
        defaultValue={state.front}
        error={state.errors?.front}
      />
      <Field
        name="back"
        label="Back (answer)"
        placeholder="e.g. Mitochondria"
        defaultValue={state.back}
        error={state.errors?.back}
      />
      {state.error && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-neutral-900 px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Saving…" : "Save card"}
      </button>
    </form>
  );
}
