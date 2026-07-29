import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LoadingState({ label }: { label: string }) {
  return (
    <div className="space-y-4" role="status" aria-label={label}>
      <div className="bg-muted h-20 animate-pulse rounded-xl" />
      <div className="bg-muted h-20 animate-pulse rounded-xl" />
      <div className="bg-muted h-20 animate-pulse rounded-xl" />
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center"
      role="alert"
    >
      <AlertCircle className="text-destructive size-6" />
      <h2 className="mt-3 font-semibold">Unable to load data</h2>
      <p className="text-muted-foreground mt-1 text-sm">{message}</p>
      <Button className="mt-4" variant="outline" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}
