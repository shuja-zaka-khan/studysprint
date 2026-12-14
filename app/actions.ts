"use server";

import { revalidatePath } from "next/cache";
import { createCard } from "@/lib/cards";
import { createDeck } from "@/lib/decks";
import { type CardErrors, validateCard, validateDeckName } from "@/lib/validation";

// "use server" files may only export async functions, so this stays private.
const GENERIC_ERROR = "Something went wrong. Please try again.";

export type CreateDeckState = { error?: string; name?: string };

export async function createDeckAction(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = String(formData.get("name") ?? "");
  const result = validateDeckName(raw);
  if (!result.ok) return { error: result.error, name: raw };

  try {
    await createDeck(result.value);
  } catch (err) {
    console.error("createDeck failed", err); // details stay in server logs (AC-E1)
    return { error: GENERIC_ERROR, name: raw };
  }

  revalidatePath("/");
  return {};
}

export type CreateCardState = { errors?: CardErrors; error?: string; front?: string; back?: string };

/** Bound to a deck id in the form: createCardAction.bind(null, deckId). */
export async function createCardAction(
  deckId: string,
  _prev: CreateCardState,
  formData: FormData,
): Promise<CreateCardState> {
  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");
  const result = validateCard({ front, back });
  if (!result.ok) return { errors: result.errors, front, back };

  try {
    await createCard(deckId, result.value.front, result.value.back);
  } catch (err) {
    console.error("createCard failed", err);
    return { error: GENERIC_ERROR, front, back };
  }

  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/"); // card counts on the deck list
  return {};
}
