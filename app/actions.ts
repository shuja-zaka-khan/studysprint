"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { answerCard, createCard } from "@/lib/cards";
import { createDeck, deleteDeck } from "@/lib/decks";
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

export type AnswerResult = { ok: true; box: number } | { ok: false; error: string };

/**
 * Save one study answer immediately (PRD AC-S3). Deliberately no revalidatePath:
 * that would re-render the study page and reorder the cards mid-session, but the
 * order must stay fixed until the session ends (PRD section 5). Pages that show
 * boxes read fresh data on every request.
 */
export async function answerCardAction(cardId: string, correct: boolean): Promise<AnswerResult> {
  if (typeof correct !== "boolean") return { ok: false, error: GENERIC_ERROR };
  try {
    const box = await answerCard(cardId, correct);
    return { ok: true, box };
  } catch (err) {
    console.error("answerCard failed", err);
    return { ok: false, error: GENERIC_ERROR };
  }
}

/** Delete a deck and its cards, then go to the deck list (PRD AC-X3). */
export async function deleteDeckAction(deckId: string): Promise<{ error: string }> {
  try {
    await deleteDeck(deckId);
  } catch (err) {
    console.error("deleteDeck failed", err);
    return { error: GENERIC_ERROR };
  }
  revalidatePath("/");
  redirect("/"); // outside try: redirect works by throwing
}
