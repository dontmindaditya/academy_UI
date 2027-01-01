"use client";

import type { ReactNode } from "react";

import { useFormStatus } from "react-dom";

import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SubmitButtonProps {
  children: ReactNode;
  pendingText?: string;
  disabled?: boolean;
  className?: string;
  destructive?: boolean;
}

export default function SubmitButton({
  children,
  pendingText = "Saving...",
  disabled = false,
  className,
  destructive = false,
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending || disabled}
      aria-busy={pending}
      className={cn(
        "h-11 rounded-md px-6 font-medium shadow-none",
        destructive
          ? "bg-red-600 text-white hover:bg-red-700"
          : "bg-primary text-primary-foreground hover:bg-primary/90",
        className
      )}
    >
      {pending && (
        <LoaderCircle
          aria-hidden="true"
          className="size-4 animate-spin
          motion-reduce:animate-none"
        />
      )}

      {pending ? pendingText : children}
    </Button>
  );
}