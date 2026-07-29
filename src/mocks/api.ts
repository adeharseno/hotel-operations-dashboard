import dashboardData from "./dashboard.json";
import ordersData from "./orders.json";
import type { DashboardData, Order, OrderStatus } from "@/types";

type Resource = "dashboard" | "orders" | "update";

const delay = 700;

function load<T>(resource: Resource, data: T) {
  return new Promise<T>((resolve, reject) => {
    window.setTimeout(() => {
      const failedResource = new URLSearchParams(window.location.search).get(
        "error",
      );

      if (failedResource === resource) {
        reject(new Error(`Unable to load ${resource}.`));
        return;
      }

      resolve(structuredClone(data));
    }, delay);
  });
}

export function getDashboard() {
  return load("dashboard", dashboardData.data as DashboardData);
}

export function getOrders() {
  return load("orders", ordersData.data as Order[]);
}

export function updateOrderStatus(order: Order, status: OrderStatus) {
  return load("update", { ...order, status });
}

export async function getDashboardOverview() {
  const [dashboard, orders] = await Promise.all([
    getDashboard(),
    load("dashboard", ordersData.data as Order[]),
  ]);

  return { dashboard, orders };
}

export function clearMockError() {
  const url = new URL(window.location.href);
  url.searchParams.delete("error");
  window.history.replaceState({}, "", url);
}
