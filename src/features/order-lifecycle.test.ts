import { describe, expect, it } from "vitest";
import { canCancel, canTransition, getNextStatus } from "./order-lifecycle";

describe("order lifecycle", () => {
  it("moves orders through the lifecycle in sequence", () => {
    expect(getNextStatus("new")).toBe("acknowledged");
    expect(getNextStatus("acknowledged")).toBe("in-progress");
    expect(getNextStatus("in-progress")).toBe("completed");
  });

  it("does not allow skipped or reversed transitions", () => {
    expect(canTransition("new", "completed")).toBe(false);
    expect(canTransition("in-progress", "acknowledged")).toBe(false);
    expect(getNextStatus("completed")).toBeNull();
    expect(getNextStatus("cancelled")).toBeNull();
  });

  it("allows cancellation only from a non-final status", () => {
    expect(canCancel("new")).toBe(true);
    expect(canCancel("acknowledged")).toBe(true);
    expect(canCancel("in-progress")).toBe(true);
    expect(canCancel("completed")).toBe(false);
    expect(canCancel("cancelled")).toBe(false);
  });
});
