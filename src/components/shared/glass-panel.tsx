import type {
  ComponentPropsWithoutRef,
} from "react";

import { cn } from "@/lib/utils";

interface GlassPanelProps
  extends ComponentPropsWithoutRef<"div"> {
  variant?: "light" | "dark";
  blur?: "small" | "medium" | "large";
}

const variants = {
  light:
    "border-white/50 bg-card/75 text-foreground",

  dark:
    "border-white/20 bg-slate-950/60 text-white",
};

const blurStyles = {
  small: "backdrop-blur-sm",
  medium: "backdrop-blur-md",
  large: "backdrop-blur-xl",
};

export default function GlassPanel({
  children,
  variant = "light",
  blur = "medium",
  className,
  ...props
}: GlassPanelProps) {
  return (
    <div
      {...props}
      className={cn(
        "rounded-lg border",
        "shadow-[0_4px_24px_rgba(15,23,42,0.06)]",
        variants[variant],
        blurStyles[blur],
        className
      )}
    >
      {children}
    </div>
  );
}