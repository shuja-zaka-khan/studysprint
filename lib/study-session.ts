// One study pass over a fixed list of cards (PRD AC-S2, AC-S7). Pure; used with useReducer.

export type SessionState = {
  index: number; // position of the current card in the ordered list
  revealed: boolean; // is the back showing?
  gotIt: number;
  missed: number;
  total: number;
};

export type SessionAction =
  | { type: "reveal" }
  | { type: "answer"; correct: boolean };

export function initSession(total: number): SessionState {
  return { index: 0, revealed: false, gotIt: 0, missed: 0, total };
}

export function isDone(state: SessionState): boolean {
  return state.index >= state.total;
}

export function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case "reveal":
      return isDone(state) ? state : { ...state, revealed: true };
    case "answer":
      if (isDone(state) || !state.revealed) return state;
      return {
        ...state,
        index: state.index + 1,
        revealed: false,
        gotIt: state.gotIt + (action.correct ? 1 : 0),
        missed: state.missed + (action.correct ? 0 : 1),
      };
  }
}
