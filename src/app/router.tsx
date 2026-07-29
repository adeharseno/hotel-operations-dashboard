import { createBrowserRouter, RouterProvider } from "react-router";
import { AppLayout } from "@/components/layout/app-layout";
import { DashboardPage } from "@/features/dashboard";
import { OrdersPage } from "@/features/orders";
import { RouteError } from "@/routes/route-error";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "orders", element: <OrdersPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
