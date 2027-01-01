"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

import {
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import { switchThemeWithTransition } from "@/utils/theme-transition";

interface AppearanceMenuProps {
  onSelect?: () => void;
}

export function AppearanceMenu({ onSelect }: AppearanceMenuProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted ? (theme ?? "system") : "light";

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground data-open:bg-accent">
        <Monitor className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
        <span>Appearance</span>
      </DropdownMenuSubTrigger>

      <DropdownMenuSubContent
        sideOffset={6}
        className="w-40 rounded-[10px] border border-border bg-popover p-1 text-popover-foreground shadow-md"
      >
        <DropdownMenuRadioGroup
          value={currentTheme}
          onValueChange={(value) => {
            if (value === "light" || value === "dark" || value === "system") {
              onSelect?.();
              switchThemeWithTransition(value, setTheme);
            }
          }}
        >
          <DropdownMenuRadioItem
            value="light"
            className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
          >
            <Sun className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
            <span>Light</span>
          </DropdownMenuRadioItem>

          <DropdownMenuRadioItem
            value="dark"
            className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
          >
            <Moon className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
            <span>Dark</span>
          </DropdownMenuRadioItem>

          <DropdownMenuRadioItem
            value="system"
            className="min-h-9 cursor-pointer gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-150 focus:bg-accent focus:text-foreground"
          >
            <Monitor className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
            <span>System</span>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

export default AppearanceMenu;
