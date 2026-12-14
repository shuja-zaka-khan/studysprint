// Deck queries. Server-only: every function talks to Supabase with the secret key.
import "server-only";
import { connection } from "next/server";
import { db } from "./db";

export type DeckSummary = { id: string; name: string; cardCount: number };
export type Deck = { id: string; name: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** All decks, newest first, with how many cards each has (PRD AC-D5). */
export async function listDecks(): Promise<DeckSummary[]> {
  await connection(); // always read fresh data at request time, never at build time
  const { data, error } = await db()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data.map((d) => ({
    id: d.id,
    name: d.name,
    cardCount: d.cards?.[0]?.count ?? 0,
  }));
}

/** One deck, or null if the id is malformed or unknown. */
export async function getDeck(id: string): Promise<Deck | null> {
  await connection();
  if (!UUID.test(id)) return null;
  const { data, error } = await db().from("decks").select("id, name").eq("id", id).maybeSingle();
  if (error) throw error;
  return data;
}

/** Insert a deck. `name` must already be validated with validateDeckName. */
export async function createDeck(name: string): Promise<void> {
  const { error } = await db().from("decks").insert({ name });
  if (error) throw error;
}

/** Delete a deck; its cards go with it via `on delete cascade` in the schema. */
export async function deleteDeck(id: string): Promise<void> {
  const { error } = await db().from("decks").delete().eq("id", id);
  if (error) throw error;
}
