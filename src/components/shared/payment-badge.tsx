import type { PaymentStatus } from "@/types";
import { Badge } from "@/components/ui/badge";

const variants = {
  pending: "warning",
  paid: "success",
  failed: "destructive",
} as const;

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return <Badge variant={variants[status]}>{status}</Badge>;
}
