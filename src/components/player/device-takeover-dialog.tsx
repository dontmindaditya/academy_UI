"use client";

import { MonitorSmartphone } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface DeviceTakeoverDialogProps {
  open: boolean;
  pending: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeviceTakeoverDialog({
  open,
  pending,
  onConfirm,
  onCancel,
}: DeviceTakeoverDialogProps) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(value) => {
        if (!value && !pending) {
          onCancel();
        }
      }}
    >
      <AlertDialogContent
        className="max-w-md rounded-xl
        border-border bg-card p-6"
      >
        <AlertDialogHeader>
          <div
            className="mb-4 flex size-12
            items-center justify-center
            rounded-lg bg-muted"
          >
            <MonitorSmartphone
              className="size-6 text-foreground"
            />
          </div>

          <AlertDialogTitle
            className="text-xl font-semibold
            tracking-tight text-foreground"
          >
            Playing on another device
          </AlertDialogTitle>

          <AlertDialogDescription
            className="mt-2 text-sm leading-6
            text-muted-foreground"
          >
            This account is currently playing a lesson
            on another device. Continuing here will stop
            playback on that device.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-4 gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={onCancel}
          >
            Cancel
          </Button>

          <Button
            type="button"
            disabled={pending}
            onClick={onConfirm}
            className="bg-primary text-primary-foreground
            shadow-none hover:bg-primary"
          >
            {pending ? "Connecting..." : "Play here"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}