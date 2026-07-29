import {
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  ReceiptText,
  Trophy,
  Users,
} from "lucide-react";
import { ErrorState, LoadingState } from "@/components/shared/data-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card } from "@/components/ui/card";
import { useAsyncData } from "@/hooks/use-async-data";
import { clearMockError, getDashboardOverview } from "@/mocks/api";
import { formatCurrency, formatDate } from "@/utils";

export function DashboardPage() {
  const { data, error, isLoading, retry } = useAsyncData(getDashboardOverview);

  function retryRequest() {
    clearMockError();
    retry();
  }

  return (
    <section className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="A snapshot of today's hotel operations."
      />

      {isLoading && <LoadingState label="Loading dashboard" />}
      {error && (
        <ErrorState
          message="Unable to load dashboard."
          onRetry={retryRequest}
        />
      )}
      {data && <DashboardContent {...data} />}
    </section>
  );
}

function DashboardContent({
  dashboard,
  orders,
}: Awaited<ReturnType<typeof getDashboardOverview>>) {
  const metrics = dashboard.metrics;
  const summary = [
    {
      label: "Active guests",
      value: metrics.activeGuests,
      detail: "Guests with active requests",
      icon: Users,
    },
    {
      label: "Pending orders",
      value: metrics.pendingOrders,
      detail: "Waiting to be acknowledged",
      icon: Clock3,
    },
    {
      label: "Completed today",
      value: metrics.completedOrders,
      detail: "Orders fulfilled today",
      icon: CheckCircle2,
    },
    {
      label: "Revenue today",
      value: formatCurrency(metrics.revenueToday, {
        currency: metrics.currency,
      }),
      detail: "From hotel services",
      icon: CircleDollarSign,
    },
    {
      label: "Average order value",
      value: formatCurrency(metrics.averageOrderValue, {
        currency: metrics.currency,
      }),
      detail: "Across non-cancelled orders",
      icon: ReceiptText,
    },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {summary.map(({ label, value, detail, icon: Icon }) => (
          <Card key={label} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{label}</p>
                <p className="mt-2 text-2xl font-semibold">{value}</p>
              </div>
              <span className="bg-secondary text-secondary-foreground rounded-lg p-2.5">
                <Icon className="size-5" />
              </span>
            </div>
            <p className="text-muted-foreground mt-3 text-xs">{detail}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6 p-5">
        <div className="flex items-center gap-2">
          <Trophy className="text-primary size-5" />
          <div>
            <h2 className="font-semibold">Top selling services</h2>
            <p className="text-muted-foreground text-sm">
              Services with the most orders today
            </p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {metrics.topSellingServices.map((item, index) => (
            <div
              key={item.service}
              className="bg-muted/60 flex items-center gap-3 rounded-lg p-3"
            >
              <span className="bg-background grid size-8 shrink-0 place-items-center rounded-full border text-sm font-semibold">
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-medium">{item.service}</p>
                <p className="text-muted-foreground text-xs">
                  {item.orders} orders
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-6 overflow-hidden">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold">Recent orders</h2>
          <p className="text-muted-foreground mt-0.5 text-sm">
            Latest guest service requests
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/60 text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Guest</th>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Requested</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id}>
                  <td className="px-5 py-4 font-medium">{order.id}</td>
                  <td className="px-5 py-4">
                    {order.guestName}
                    <span className="text-muted-foreground ml-2">
                      Room {order.roomNumber}
                    </span>
                  </td>
                  <td className="px-5 py-4">{order.service}</td>
                  <td className="text-muted-foreground px-5 py-4">
                    {formatDate(order.orderTime, "h:mm a")}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
