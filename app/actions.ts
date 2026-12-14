"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks";
import { validateDeckName } from "@/lib/validation";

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
