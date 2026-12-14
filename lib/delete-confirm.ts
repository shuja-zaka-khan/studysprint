// Two-step "Are you sure?" flow for deleting a deck (PRD AC-X1..X3). Pure; used with useReducer.

export type ConfirmState = "idle" | "confirming" | "deleting";
export type ConfirmAction = "request" | "cancel" | "confirm" | "failed";

export const initialConfirm: ConfirmState = "idle";

export function confirmReducer(state: ConfirmState, action: ConfirmAction): ConfirmState {
  switch (action) {
    case "request":
      return state === "idle" ? "confirming" : state;
    case "cancel":
      return state === "confirming" ? "idle" : state;
    case "confirm":
      return state === "confirming" ? "deleting" : state;
    case "failed":
      return state === "deleting" ? "confirming" : state;
  }
}
