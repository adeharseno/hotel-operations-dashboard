import type { Order, OrderStatus, ServiceType } from "@/types";

export function filterOrders(
  orders: Order[],
  query: string,
  status: "all" | OrderStatus,
  service: "all" | ServiceType = "all",
  sort: "newest" | "oldest" = "newest",
) {
  return orders
    .filter((order) => {
      const matchesSearch =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.guestName.toLowerCase().includes(query) ||
        order.roomNumber.includes(query);

      return (
        matchesSearch &&
        (status === "all" || order.status === status) &&
        (service === "all" || order.service === service)
      );
    })
    .sort((first, second) => {
      const difference =
        new Date(second.orderTime).getTime() -
        new Date(first.orderTime).getTime();
      return sort === "newest" ? difference : -difference;
    });
}
