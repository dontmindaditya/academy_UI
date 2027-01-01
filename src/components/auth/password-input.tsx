"use client";

import {
  forwardRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";

type PasswordInputProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type"
>;

const PasswordInput = forwardRef<
  HTMLInputElement,
  PasswordInputProps
>(function PasswordInput(
  {
    className = "",
    disabled,
    ...props
  },
  ref
) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        ref={ref}
        type={visible ? "text" : "password"}
        disabled={disabled}
        className={`h-11 rounded-md border-input
        bg-card pr-12 text-foreground shadow-none
        placeholder:text-muted-foreground
        focus-visible:border-border
        focus-visible:ring-ring
        ${className}`}
      />

      <button
        type="button"
        disabled={disabled}
        aria-label={
          visible ? "Hide password" : "Show password"
        }
        aria-pressed={visible}
        onClick={() => setVisible((value) => !value)}
        className="absolute right-1 top-1/2 flex size-10
        -translate-y-1/2 items-center justify-center
        rounded-md text-muted-foreground hover:text-foreground
        focus-visible:outline-2
        focus-visible:outline-[#09090B]"
      >
        {visible ? (
          <EyeOff className="size-[18px]" />
        ) : (
          <Eye className="size-[18px]" />
        )}
      </button>
    </div>
  );
});

export default PasswordInput;