import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Film,
  Loader2,
  UploadCloud,
} from "lucide-react"

import { cn } from "@/lib/utils"

interface VideoStatusProps {
  status: "uploading" | "processing" | "ready" | "failed" | null
  checking?: boolean
}

const videoStates = {
  uploading: {
    label: "Uploading video",
    description: "Your video is being transferred.",
    icon: UploadCloud,
    background: "bg-sky-50",
    color: "text-sky-700",
  },

  processing: {
    label: "Processing video",
    description: "Preparing the video for playback.",
    icon: Clock3,
    background: "bg-amber-50",
    color: "text-amber-700",
  },

  ready: {
    label: "Video ready",
    description: "The video is ready for playback.",
    icon: CheckCircle2,
    background: "bg-muted",
    color: "text-foreground",
  },

  failed: {
    label: "Video processing failed",
    description: "Review the video and upload it again.",
    icon: AlertCircle,
    background: "bg-red-50",
    color: "text-red-700",
  },

  empty: {
    label: "No video uploaded",
    description: "Add a video to this lesson.",
    icon: Film,
    background: "bg-muted/50",
    color: "text-muted-foreground",
  },
}

export default function VideoStatus({
  status,
  checking = false,
}: VideoStatusProps) {
  const state = videoStates[status ?? "empty"]
  const Icon = state.icon

  return (
    <div
      role="status"
      className={cn(
        "flex items-center justify-between gap-4 rounded-lg p-4",
        state.background
      )}
    >
      <div className="flex items-start gap-3">
        <Icon
          className={cn("mt-0.5 size-5 shrink-0", state.color)}
        />

        <div>
          <p className={cn("text-sm font-medium", state.color)}>
            {state.label}
          </p>

          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {state.description}
          </p>
        </div>
      </div>

      {checking && (
        <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" />
      )}
    </div>
  )
}