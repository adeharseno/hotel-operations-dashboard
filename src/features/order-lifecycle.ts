import type { OrderStatus } from "@/types";

const nextStatus: Partial<Record<OrderStatus, OrderStatus>> = {
  new: "acknowledged",
  acknowledged: "in-progress",
  "in-progress": "completed",
};

export const actionLabels: Partial<Record<OrderStatus, string>> = {
  new: "Acknowledge order",
  acknowledged: "Start processing",
  "in-progress": "Mark as completed",
};

export function getNextStatus(status: OrderStatus) {
  return nextStatus[status] ?? null;
}

export function canCancel(status: OrderStatus) {
  return status !== "completed" && status !== "cancelled";
}

export function canTransition(from: OrderStatus, to: OrderStatus) {
  return nextStatus[from] === to || (to === "cancelled" && canCancel(from));
}
