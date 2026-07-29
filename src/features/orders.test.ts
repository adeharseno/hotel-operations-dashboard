import { describe, expect, it } from "vitest";
import ordersData from "@/mocks/orders.json";
import { filterOrders } from "./order-filter";
import type { Order } from "@/types";

const orders = ordersData.data as Order[];

describe("filterOrders", () => {
  it("matches a guest, room, or order ID", () => {
    expect(filterOrders(orders, "maya", "all")).toHaveLength(1);
    expect(filterOrders(orders, "315", "all")).toHaveLength(1);
    expect(filterOrders(orders, "ord-100", "all")).toHaveLength(9);
  });

  it("filters by status", () => {
    expect(filterOrders(orders, "", "new")).toEqual([orders[5], orders[0]]);
    expect(filterOrders(orders, "sarah", "new")).toEqual([]);
  });

  it("combines search, status, and service filters", () => {
    expect(filterOrders(orders, "204", "new", "Room Service")).toEqual([
      orders[0],
    ]);
    expect(filterOrders(orders, "204", "new", "Laundry")).toEqual([]);
  });

  it("sorts orders by newest or oldest", () => {
    expect(filterOrders(orders, "", "all", "all", "newest")[0]?.id).toBe(
      "ORD-1006",
    );
    expect(filterOrders(orders, "", "all", "all", "oldest")[0]?.id).toBe(
      "ORD-1007",
    );
  });
});
