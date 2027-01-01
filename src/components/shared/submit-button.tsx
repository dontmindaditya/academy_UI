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
        "h-11 rounded-md px-6 font-medium",
        "text-white shadow-none",
        destructive
          ? "bg-red-600 hover:bg-red-700"
          : "bg-primary hover:bg-primary",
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