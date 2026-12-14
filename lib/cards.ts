// Card queries. Server-only: every function talks to Supabase with the secret key.
import "server-only";
import { connection } from "next/server";
import { db } from "./db";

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

/** Insert a card in Box 1 (DB default). Input must already pass validateCard. */
export async function createCard(deckId: string, front: string, back: string): Promise<void> {
  const { error } = await db().from("cards").insert({ deck_id: deckId, front, back });
  if (error) throw error;
}
