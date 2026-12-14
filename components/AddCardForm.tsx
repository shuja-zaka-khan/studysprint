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
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-bold">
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
        className="field resize-y font-serif text-lg"
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="field-error">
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
    <form
      action={formAction}
      className="flex flex-col gap-4 rounded-xl border border-ink/10 bg-stock p-5 sm:p-6"
      noValidate
    >
      <h2 className="font-serif text-2xl font-semibold">Add a card</h2>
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
        <p role="alert" className="field-error">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="btn btn-primary sm:self-start">
        {pending ? "Saving…" : "Save card"}
      </button>
    </form>
  );
}
