import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

export const Drawer = DialogPrimitive.Root;
export const DrawerTrigger = DialogPrimitive.Trigger;
export const DrawerClose = DialogPrimitive.Close;

interface DrawerContentProps extends PropsWithChildren {
  className?: string;
  title: string;
  description?: string;
}

export function DrawerContent({
  children,
  className,
  title,
  description,
}: DrawerContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/45" />
      <DialogPrimitive.Content
        className={cn(
          "bg-background fixed inset-y-0 right-0 z-50 w-full max-w-lg border-l p-6 shadow-xl outline-none",
          className,
        )}
      >
        <DialogPrimitive.Title className="text-lg font-semibold">
          {title}
        </DialogPrimitive.Title>
        {description ? (
          <DialogPrimitive.Description className="text-muted-foreground mt-1 text-sm">
            {description}
          </DialogPrimitive.Description>
        ) : null}
        <div className="mt-6">{children}</div>
        <DialogPrimitive.Close
          className="focus:ring-ring absolute top-4 right-4 rounded-sm p-1 opacity-70 hover:opacity-100 focus:ring-2 focus:outline-none"
          aria-label="Close drawer"
        >
          <X className="size-4" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
