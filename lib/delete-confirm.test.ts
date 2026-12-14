import { describe, expect, it } from "vitest";
import { confirmReducer, initialConfirm } from "./delete-confirm";

describe("delete-deck confirmation", () => {
  it("starts idle", () => {
    expect(initialConfirm).toBe("idle");
  });

  it("'request' asks 'Are you sure?' instead of deleting", () => {
    expect(confirmReducer("idle", "request")).toBe("confirming");
  });

  it("'cancel' goes back to idle", () => {
    expect(confirmReducer("confirming", "cancel")).toBe("idle");
  });

  it("'confirm' after the question starts deleting", () => {
    expect(confirmReducer("confirming", "confirm")).toBe("deleting");
  });

  it("'confirm' without first asking does nothing (never a one-click delete)", () => {
    expect(confirmReducer("idle", "confirm")).toBe("idle");
  });

  it("a failed delete returns to the question so the user can retry", () => {
    expect(confirmReducer("deleting", "failed")).toBe("confirming");
  });
});
