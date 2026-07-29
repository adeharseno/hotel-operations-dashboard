import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="bg-background/90 sticky top-0 z-20 flex h-16 items-center border-b px-4 backdrop-blur md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu />
      </Button>
      <div className="ml-auto text-right">
        <p className="text-sm font-medium">Hotel Operations</p>
        <p className="text-muted-foreground text-xs">Wednesday, July 29</p>
      </div>
    </header>
  );
}
