import Link from "next/link";

import { Mail } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EmailVerificationProps {
  email: string;
}

export default function EmailVerification({
  email,
}: EmailVerificationProps) {
  return (
    <div className="space-y-7">
      <div
        className="flex size-12 items-center
        justify-center rounded-lg bg-muted"
      >
        <Mail className="size-6 text-foreground" />
      </div>

      <div className="space-y-4">
        <h1
          className="text-3xl font-bold
          tracking-tight text-foreground"
        >
          Check your email
        </h1>

        <p className="text-sm leading-7 text-muted-foreground">
          Check your inbox at{" "}
          <span
            className="break-all font-medium
            text-foreground"
          >
            {email}
          </span>{" "}
          and follow the instructions in the email.
        </p>

        <p className="text-sm leading-6 text-muted-foreground">
          If you can't find it, check your spam or
          promotions folder.
        </p>
      </div>

      <Button
        asChild
        className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
      >
        <Link href="/login">Return to login</Link>
      </Button>
    </div>
  );
}