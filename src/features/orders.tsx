import { useState } from "react";
import { AlertTriangle, Search, X } from "lucide-react";
import { toast } from "sonner";
import { ErrorState, LoadingState } from "@/components/shared/data-state";
import { PageHeader } from "@/components/shared/page-header";
import { PaymentBadge } from "@/components/shared/payment-badge";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { useAsyncData } from "@/hooks/use-async-data";
import { clearMockError, getOrders, updateOrderStatus } from "@/mocks/api";
import { formatCurrency, formatDate } from "@/utils";
import type { Order, OrderStatus, ServiceType } from "@/types";
import { filterOrders } from "./order-filter";
import {
  actionLabels,
  canCancel,
  canTransition,
  getNextStatus,
} from "./order-lifecycle";
import { getSlaDueTime, isSlaBreached } from "./order-sla";

const statuses: Array<{ value: "all" | OrderStatus; label: string }> = [
  { value: "all", label: "All statuses" },
  { value: "new", label: "New" },
  { value: "acknowledged", label: "Acknowledged" },
  { value: "in-progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];
const services: Array<"all" | ServiceType> = [
  "all",
  "Room Service",
  "Housekeeping",
  "Laundry",
  "Extra Bed",
  "Spa & Massage",
];

export function OrdersPage() {
  const {
    data: orders,
    error,
    isLoading,
    retry,
    setData: setOrders,
  } = useAsyncData(getOrders);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | OrderStatus>("all");
  const [service, setService] = useState<"all" | ServiceType>("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const query = search.trim().toLowerCase();
  const visibleOrders = filterOrders(
    orders ?? [],
    query,
    status,
    service,
    sort,
  );

  async function updateStatus(nextStatus: OrderStatus) {
    if (!selectedOrder || !canTransition(selectedOrder.status, nextStatus)) {
      return;
    }

    setIsUpdating(true);

    try {
      const updatedOrder = await updateOrderStatus(selectedOrder, nextStatus);
      setOrders((current) =>
        current?.map((order) =>
          order.id === updatedOrder.id ? updatedOrder : order,
        ),
      );
      setSelectedOrder(updatedOrder);
      toast.success("Order status updated", {
        description: `${updatedOrder.id} is now ${nextStatus.replace("-", " ")}.`,
      });
    } catch {
      toast.error("Unable to update order", {
        description: "The order was not changed. Please try again.",
      });
    } finally {
      setIsUpdating(false);
    }
  }

  async function cancelOrder() {
    if (
      selectedOrder &&
      canCancel(selectedOrder.status) &&
      window.confirm(
        `Cancel ${selectedOrder.id}? This action cannot be undone.`,
      )
    ) {
      await updateStatus("cancelled");
    }
  }

  function retryRequest() {
    clearMockError();
    retry();
  }

  if (isLoading) {
    return (
      <section className="space-y-6">
        <PageHeader
          title="Orders"
          description="Track and manage guest service requests."
        />
        <LoadingState label="Loading orders" />
      </section>
    );
  }

  if (error) {
    return (
      <section className="space-y-6">
        <PageHeader
          title="Orders"
          description="Track and manage guest service requests."
        />
        <ErrorState message="Unable to load orders." onRetry={retryRequest} />
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <PageHeader
        title="Orders"
        description="Track and manage guest service requests."
      />

      <Card>
        <div className="grid gap-3 border-b p-4 sm:grid-cols-2 xl:grid-cols-[minmax(16rem,1fr)_auto_auto_auto]">
          <div className="relative sm:col-span-2 xl:col-span-1">
            <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search guest, room, or order"
              aria-label="Search orders"
              className="pr-9 pl-9"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="text-muted-foreground absolute top-1/2 right-3 -translate-y-1/2"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as "all" | OrderStatus)
            }
            className="border-input bg-background h-9 rounded-md border px-3 text-sm"
            aria-label="Filter by status"
          >
            {statuses.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <select
            value={service}
            onChange={(event) =>
              setService(event.target.value as "all" | ServiceType)
            }
            className="border-input bg-background h-9 rounded-md border px-3 text-sm"
            aria-label="Filter by service"
          >
            {services.map((option) => (
              <option key={option} value={option}>
                {option === "all" ? "All services" : option}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(event) =>
              setSort(event.target.value as "newest" | "oldest")
            }
            className="border-input bg-background h-9 rounded-md border px-3 text-sm"
            aria-label="Sort orders"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        {visibleOrders.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/60 text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">Order</th>
                  <th className="px-5 py-3 font-medium">Guest</th>
                  <th className="px-5 py-3 font-medium">Service</th>
                  <th className="px-5 py-3 text-center font-medium">Qty</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Payment</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y">
                {visibleOrders.map((order) => {
                  const slaBreached = isSlaBreached(order);
                  const paymentFailed = order.paymentStatus === "failed";

                  return (
                    <tr
                      key={order.id}
                      className={
                        slaBreached
                          ? "bg-red-50 hover:bg-red-100/70"
                          : paymentFailed
                            ? "bg-rose-50/70 hover:bg-rose-100/70"
                            : "hover:bg-muted/30"
                      }
                    >
                      <td className="px-5 py-4">
                        <p className="font-medium">{order.id}</p>
                        <p className="text-muted-foreground text-xs">
                          {formatDate(order.orderTime, "MMM d, h:mm a")}
                        </p>
                        {slaBreached && (
                          <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-red-700">
                            <AlertTriangle className="size-3.5" />
                            SLA breached
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <p>{order.guestName}</p>
                        <p className="text-muted-foreground text-xs">
                          Room {order.roomNumber}
                        </p>
                      </td>
                      <td className="px-5 py-4">{order.service}</td>
                      <td className="px-5 py-4 text-center">
                        {order.quantity}
                      </td>
                      <td className="px-5 py-4">
                        {formatCurrency(order.amount, {
                          currency: order.currency,
                        })}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="px-5 py-4">
                        <PaymentBadge status={order.paymentStatus} />
                        {paymentFailed && (
                          <span className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                            <AlertTriangle className="size-3.5" />
                            Payment failed
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <p className="font-medium">No orders found</p>
            <p className="text-muted-foreground mt-1 text-sm">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </Card>

      <Drawer
        open={selectedOrder !== null}
        onOpenChange={(open) => !open && !isUpdating && setSelectedOrder(null)}
      >
        {selectedOrder && (
          <DrawerContent
            title={selectedOrder.id}
            description={`${selectedOrder.guestName} · Room ${selectedOrder.roomNumber}`}
          >
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <Detail label="Service">{selectedOrder.service}</Detail>
                <Detail label="Quantity">{selectedOrder.quantity}</Detail>
                <Detail label="Payment">
                  <PaymentBadge status={selectedOrder.paymentStatus} />
                </Detail>
                <Detail label="Status">
                  <StatusBadge status={selectedOrder.status} />
                </Detail>
                <Detail label="Requested">
                  {formatDate(selectedOrder.orderTime)}
                </Detail>
                <Detail label="SLA due">
                  <span
                    className={
                      isSlaBreached(selectedOrder)
                        ? "font-medium text-red-700"
                        : undefined
                    }
                  >
                    {formatDate(getSlaDueTime(selectedOrder.orderTime))}
                  </span>
                  {isSlaBreached(selectedOrder) && (
                    <span className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700">
                      <AlertTriangle className="size-3.5" />
                      SLA breached
                    </span>
                  )}
                </Detail>
                <Detail label="Total">
                  {formatCurrency(selectedOrder.amount, {
                    currency: selectedOrder.currency,
                  })}
                </Detail>
              </div>

              {selectedOrder.specialRequest && (
                <Detail label="Special request">
                  {selectedOrder.specialRequest}
                </Detail>
              )}

              <OrderActions
                status={selectedOrder.status}
                isUpdating={isUpdating}
                onUpdate={updateStatus}
                onCancel={cancelOrder}
              />
            </div>
          </DrawerContent>
        )}
      </Drawer>
    </section>
  );
}

function OrderActions({
  status,
  isUpdating,
  onUpdate,
  onCancel,
}: {
  status: OrderStatus;
  isUpdating: boolean;
  onUpdate: (status: OrderStatus) => Promise<void>;
  onCancel: () => Promise<void>;
}) {
  const nextStatus = getNextStatus(status);

  if (!nextStatus) {
    return (
      <p className="bg-muted text-muted-foreground rounded-lg p-3 text-sm">
        This order is {status} and cannot be updated.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Button
        className="flex-1"
        disabled={isUpdating}
        onClick={() => void onUpdate(nextStatus)}
      >
        {isUpdating ? "Updating…" : actionLabels[status]}
      </Button>
      <Button
        variant="outline"
        disabled={isUpdating}
        onClick={() => void onCancel()}
      >
        Cancel order
      </Button>
    </div>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-muted-foreground mb-1 text-xs">{label}</p>
      <div>{children}</div>
    </div>
  );
}
