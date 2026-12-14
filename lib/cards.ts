// Card queries. Server-only: every function talks to Supabase with the secret key.
import "server-only";
import { connection } from "next/server";
import { db } from "./db";
import { nextBox } from "./leitner";

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

/** All cards in a deck, oldest first (PRD AC-C5). */
export async function listCards(deckId: string): Promise<Card[]> {
  await connection();
  const { data, error } = await db()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  if (error) throw error;
  return data;
}

/**
 * Apply an answer: read the card's current box from the DB (never trust the
 * browser), compute the new box with the Leitner rules, save it immediately.
 * The update only applies if the box is still the one we read, so two answers
 * at once (two tabs, a retry) cannot silently overwrite each other.
 */
export async function answerCard(cardId: string, correct: boolean): Promise<number> {
  const { data, error } = await db().from("cards").select("box").eq("id", cardId).maybeSingle();
  if (error) throw error;
  if (!data) throw new Error(`Card ${cardId} not found`);
  const box = nextBox(data.box, correct);
  const { data: updated, error: updateError } = await db()
    .from("cards")
    .update({ box })
    .eq("id", cardId)
    .eq("box", data.box)
    .select("id");
  if (updateError) throw updateError;
  if (updated.length === 0) throw new Error(`Card ${cardId} was answered elsewhere; try again`);
  return box;
}

/** Insert a card in Box 1 (DB default). Input must already pass validateCard. */
export async function createCard(deckId: string, front: string, back: string): Promise<void> {
  const { error } = await db().from("cards").insert({ deck_id: deckId, front, back });
  if (error) throw error;
}
