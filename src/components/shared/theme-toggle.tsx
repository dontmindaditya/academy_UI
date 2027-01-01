"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Check, Monitor, Moon, Sun } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { switchThemeWithTransition } from "@/utils/theme-transition";

interface ThemeToggleProps {
  className?: string;
}

const OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeIcon =
    !mounted || resolvedTheme !== "dark" ? (
      <Sun className="size-4" strokeWidth={1.75} />
    ) : (
      <Moon className="size-4" strokeWidth={1.75} />
    );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Toggle theme"
        className={cn(
          "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
          className
        )}
      >
        {activeIcon}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="w-36 rounded-lg border border-border bg-popover p-1 text-popover-foreground"
      >
        {OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = mounted && theme === option.value;

          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => switchThemeWithTransition(option.value, setTheme)}
              className="flex cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm text-foreground focus:bg-accent focus:text-accent-foreground"
            >
              <span className="flex items-center gap-2">
                <Icon className="size-3.5 text-muted-foreground" />
                {option.label}
              </span>
              {isSelected && (
                <Check className="size-3.5 text-foreground" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default ThemeToggle;
