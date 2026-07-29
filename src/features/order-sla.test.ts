import { describe, expect, it } from "vitest";
import type { Order } from "@/types";
import { getSlaDueTime, isSlaBreached } from "./order-sla";

const order: Order = {
  id: "ORD-TEST",
  guestName: "Test Guest",
  roomNumber: "101",
  service: "Room Service",
  quantity: 1,
  amount: 10,
  currency: "USD",
  specialRequest: "",
  orderTime: "2026-07-29T06:00:00.000Z",
  status: "new",
  paymentStatus: "paid",
};

describe("order SLA", () => {
  it("sets the due time to 15 minutes after the order time", () => {
    expect(getSlaDueTime(order.orderTime).toISOString()).toBe(
      "2026-07-29T06:15:00.000Z",
    );
  });

  it("flags new orders after the 15-minute SLA", () => {
    expect(isSlaBreached(order, new Date("2026-07-29T06:16:00.000Z"))).toBe(
      true,
    );
    expect(isSlaBreached(order, new Date("2026-07-29T06:14:00.000Z"))).toBe(
      false,
    );
  });

  it("does not flag orders that are no longer new", () => {
    expect(
      isSlaBreached(
        { ...order, status: "acknowledged" },
        new Date("2026-07-29T07:00:00.000Z"),
      ),
    ).toBe(false);
  });
});
