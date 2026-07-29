import {
  BedDouble,
  LayoutDashboard,
  PanelLeftClose,
  ShoppingBag,
} from "lucide-react";
import { NavLink } from "react-router";
import { cn } from "@/utils";

const navigation = [
  {
    label: "Dashboard",
    to: "/",
    icon: LayoutDashboard,
    end: true,
  },
  { label: "Orders", to: "/orders", icon: ShoppingBag, end: false },
] as const;

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open ? (
        <button
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-label="Close navigation"
        />
      ) : null}
      <aside
        className={cn(
          "bg-card fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center gap-3 border-b px-5">
          <span className="bg-primary text-primary-foreground grid size-9 place-items-center rounded-lg">
            <BedDouble className="size-5" />
          </span>
          <span className="font-semibold">Hotel Operations</span>
          <button
            className="hover:bg-accent ml-auto rounded-md p-1.5 lg:hidden"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <PanelLeftClose className="size-4" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 p-3" aria-label="Main navigation">
          {navigation.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )
              }
            >
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
