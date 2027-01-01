"use client";

import { useState, type FormEvent } from "react";
import { QRCodeSVG } from "qrcode.react";

import { ShieldCheck } from "lucide-react";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import PasswordInput from "./password-input";
import BackupCodes from "./backup-codes";

interface TwoFactorSetupProps {
  enabled: boolean;
  required?: boolean;
}

interface SetupData {
  totpURI: string;
  backupCodes: string[];
}

export default function TwoFactorSetup({
  enabled,
  required = false,
}: TwoFactorSetupProps) {
  const [active, setActive] = useState(enabled);

  const [setup, setSetup] =
    useState<SetupData | null>(null);

  const [backupCodes, setBackupCodes] =
    useState<string[]>([]);

  const [showDisable, setShowDisable] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleEnable(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (pending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const password = String(
      formData.get("password") ?? ""
    );

    setPending(true);
    setError("");

    try {
      const { data, error: authError } =
        await authClient.twoFactor.enable({
          password,
        });

      if (authError || !data || !("totpURI" in data)) {
        setError(
          authError?.message ||
          "Unable to start two-step verification."
        );

        return;
      }

      form.reset();

      setSetup({
        totpURI: data.totpURI,
        backupCodes: data.backupCodes,
      });
    } catch {
      setError("Unable to start setup. Please try again.");
    } finally {
      setPending(false);
    }
  }

  async function handleVerify(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!setup || pending) return;

    const formData = new FormData(event.currentTarget);

    const code = String(
      formData.get("code") ?? ""
    ).replace(/\s/g, "");

    if (!/^\d{6}$/.test(code)) {
      setError("Enter a valid six-digit code.");
      return;
    }

    setPending(true);
    setError("");

    try {
      const { error: authError } =
        await authClient.twoFactor.verifyTotp({
          code,
        });

      if (authError) {
        setError(
          authError.status === 429
            ? "Too many attempts. Please wait a few minutes."
            : authError.message ||
            "Invalid verification code."
        );

        return;
      }

      setActive(true);
      setBackupCodes(setup.backupCodes);
      setSetup(null);
    } catch {
      setError("Unable to verify your code.");
    } finally {
      setPending(false);
    }
  }

  async function handleDisable(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (pending || required) return;

    const formData = new FormData(event.currentTarget);

    const password = String(
      formData.get("password") ?? ""
    );

    setPending(true);
    setError("");

    try {
      const { error: authError } =
        await authClient.twoFactor.disable({
          password,
        });

      if (authError) {
        setError(
          authError.message ||
          "Unable to disable two-step verification."
        );

        return;
      }

      setActive(false);
      setShowDisable(false);
      setSetup(null);
      setBackupCodes([]);
    } catch {
      setError("Unable to complete the request.");
    } finally {
      setPending(false);
    }
  }

  function finishSetup() {
    setBackupCodes([]);

    if (required) {
      window.location.replace("/academies");
      return;
    }

    window.location.reload();
  }

  if (backupCodes.length > 0) {
    return (
      <BackupCodes
        codes={backupCodes}
        onContinue={finishSetup}
      />
    );
  }

  return (
    <section
      className="max-w-xl rounded-xl border
      border-border bg-card p-6 md:p-8"
    >
      <div className="mb-7 flex items-start gap-4">
        <div
          className="flex size-11 shrink-0 items-center
          justify-center rounded-lg bg-muted"
        >
          <ShieldCheck className="size-5 text-foreground" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Two-step verification
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {active
              ? "Two-step verification is enabled."
              : required
                ? "Enable two-step verification to access your academy dashboard."
                : "Use an authenticator app to protect your account."}
          </p>
        </div>
      </div>

      {!active && !setup && (
        <form
          method="post"
          onSubmit={handleEnable}
          className="space-y-5"
        >
          <div className="space-y-2">
            <Label htmlFor="enable-2fa-password">
              Current password
            </Label>

            <PasswordInput
              id="enable-2fa-password"
              name="password"
              autoComplete="current-password"
              required
              disabled={pending}
            />
          </div>

          <Button
            type="submit"
            disabled={pending}
            className="h-11 bg-primary text-primary-foreground hover:bg-primary"
          >
            {pending ? "Setting up..." : "Set up verification"}
          </Button>
        </form>
      )}

      {setup && (
        <form
          method="post"
          onSubmit={handleVerify}
          className="space-y-6"
        >
          <p className="text-sm leading-6 text-muted-foreground">
            Scan this QR code using your authenticator app,
            then enter the six-digit code it generates.
          </p>

          <div
            className="flex w-fit justify-center
            rounded-lg border border-border bg-card p-4"
          >
            <QRCodeSVG
              value={setup.totpURI}
              size={180}
              level="M"
              marginSize={4}
              title="Authenticator setup QR code"
            />
          </div>

          <details className="text-sm">
            <summary
              className="cursor-pointer font-medium
              text-foreground"
            >
              Can't scan the QR code?
            </summary>

            <p className="mt-3 text-muted-foreground">
              Enter this setup key in your authenticator app.
            </p>

            <code
              className="mt-2 block select-all break-all
              rounded-md bg-muted p-3"
            >
              {new URL(setup.totpURI).searchParams.get("secret")}
            </code>
          </details>

          <div className="space-y-2">
            <Label htmlFor="setup-code">
              Verification code
            </Label>

            <Input
              id="setup-code"
              name="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="000000"
              required
              disabled={pending}
              className="h-11 max-w-64 font-mono
              tracking-[0.3em]"
            />
          </div>

          <Button
            type="submit"
            disabled={pending}
            className="h-11 bg-primary text-primary-foreground hover:bg-primary"
          >
            {pending ? "Verifying..." : "Verify and enable"}
          </Button>
        </form>
      )}

      {active && !required && !showDisable && (
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setShowDisable(true);
            setError("");
          }}
          className="border-red-200 text-red-700
          hover:bg-red-50"
        >
          Disable two-step verification
        </Button>
      )}

      {active && required && (
        <Button
          type="button"
          onClick={() =>
            window.location.assign("/academies")
          }
          className="bg-primary text-primary-foreground
          hover:bg-primary"
        >
          Continue to academies
        </Button>
      )}

      {active && showDisable && !required && (
        <form
          method="post"
          onSubmit={handleDisable}
          className="space-y-5"
        >
          <p className="text-sm leading-6 text-muted-foreground">
            Disabling two-step verification will prevent
            access to staff dashboards until you enable it again.
          </p>

          <div className="space-y-2">
            <Label htmlFor="disable-2fa-password">
              Current password
            </Label>

            <PasswordInput
              id="disable-2fa-password"
              name="password"
              autoComplete="current-password"
              required
              disabled={pending}
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={() => {
                setShowDisable(false);
                setError("");
              }}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={pending}
              className="bg-red-600 text-white
              hover:bg-red-700"
            >
              {pending ? "Disabling..." : "Confirm disable"}
            </Button>
          </div>
        </form>
      )}

      {error && (
        <p
          role="alert"
          className="mt-5 text-sm leading-6 text-red-700"
        >
          {error}
        </p>
      )}
    </section>
  );
}