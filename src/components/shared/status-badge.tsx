import type { OrderStatus } from "@/types";
import { Badge } from "@/components/ui/badge";

const variants = {
  new: "warning",
  acknowledged: "secondary",
  "in-progress": "secondary",
  completed: "success",
  cancelled: "destructive",
} as const;

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>;
}
