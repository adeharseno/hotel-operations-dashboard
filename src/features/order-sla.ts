import type { Order } from "@/types";

const SLA_MINUTES = 15;

export function getSlaDueTime(orderTime: string) {
  return new Date(new Date(orderTime).getTime() + SLA_MINUTES * 60 * 1000);
}

export function isSlaBreached(order: Order, now = new Date()) {
  return order.status === "new" && now > getSlaDueTime(order.orderTime);
}
