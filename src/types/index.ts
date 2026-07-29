export type OrderStatus =
  "new" | "acknowledged" | "in-progress" | "completed" | "cancelled";

export type PaymentStatus = "paid" | "pending" | "failed";

export type ServiceType =
  "Room Service" | "Housekeeping" | "Laundry" | "Extra Bed" | "Spa & Massage";

export interface Order {
  id: string;
  guestName: string;
  roomNumber: string;
  service: ServiceType;
  quantity: number;
  amount: number;
  currency: string;
  specialRequest: string;
  orderTime: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
}

export interface ServiceMetric {
  service: ServiceType;
  orders: number;
}

export interface DashboardMetrics {
  activeGuests: number;
  pendingOrders: number;
  revenueToday: number;
  completedOrders: number;
  averageOrderValue: number;
  topSellingServices: ServiceMetric[];
  currency: string;
}

export interface DashboardData {
  metrics: DashboardMetrics;
  generatedAt: string;
}
