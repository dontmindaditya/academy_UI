"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import {
  Play,
  LoaderCircle,
  Film,
} from "lucide-react";

import HlsPlayer from "./hls-player";
import IframePlayer from "./iframe-player";

import PlayerError from "./player-error";

import DeviceTakeoverDialog from "./device-takeover-dialog";

export type VideoStatus =
  | "uploading"
  | "processing"
  | "ready"
  | "failed"
  | null;

export type PlayResult =
  | {
    stream: string;
    mark: string;
  }
  | {
    src: string;
  }
  | {
    busy: true;
  }
  | {
    error: string;
  };

type PlaybackSource =
  | {
    type: "hls";
    stream: string;
    mark: string;
  }
  | {
    type: "iframe";
    src: string;
  };

interface VideoPlayerProps {
  lessonId: string;
  title: string;
  status: VideoStatus;
  coverId?: string | null;

  allowedIframeOrigins?: string[];

  playAction: (
    lessonId: string,
    takeOver: boolean
  ) => Promise<PlayResult>;

  beatAction: (
    lessonId: string,
    visible: boolean
  ) => Promise<boolean>;
}

function VideoSession({
  lessonId,
  title,
  status,
  coverId,
  allowedIframeOrigins = [],
  playAction,
  beatAction,
}: VideoPlayerProps) {
  const [source, setSource] =
    useState<PlaybackSource | null>(null);

  const [pending, setPending] = useState(false);

  const [busy, setBusy] = useState(false);

  const [playing, setPlaying] = useState(false);

  const [error, setError] = useState("");

  const mounted = useRef(true);
  const requesting = useRef(false);
  const sessionVersion = useRef(0);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
      sessionVersion.current += 1;
    };
  }, []);

  const stopPlayback = useCallback(
    (message: string) => {
      sessionVersion.current += 1;

      setSource(null);
      setPlaying(false);
      setBusy(false);
      setError(message);
    },
    []
  );

  async function startPlayback(takeOver = false) {
    if (requesting.current || status !== "ready") {
      return;
    }

    requesting.current = true;

    const version = ++sessionVersion.current;

    setPending(true);
    setError("");

    try {
      const result = await playAction(
        lessonId,
        takeOver
      );

      if (
        !mounted.current ||
        version !== sessionVersion.current
      ) {
        return;
      }

      if ("error" in result) {
        stopPlayback(result.error);
        return;
      }

      if ("busy" in result) {
        setBusy(true);
        return;
      }

      setBusy(false);

      if ("stream" in result) {
        if (!result.stream || !result.mark.trim()) {
          stopPlayback(
            "Unable to initialize protected playback."
          );

          return;
        }

        setSource({
          type: "hls",
          stream: result.stream,
          mark: result.mark,
        });

        return;
      }

      if ("src" in result) {
        setSource({
          type: "iframe",
          src: result.src,
        });
      }
    } catch {
      if (mounted.current) {
        stopPlayback(
          "Unable to start playback. Please try again."
        );
      }
    } finally {
      requesting.current = false;

      if (mounted.current) {
        setPending(false);
      }
    }
  }

  useEffect(() => {
    if (
      !source ||
      source.type !== "hls" ||
      !playing
    ) {
      return;
    }

    let disposed = false;
    let sending = false;

    async function sendHeartbeat() {
      if (disposed || sending) return;

      sending = true;

      try {
        const valid = await beatAction(
          lessonId,
          document.visibilityState === "visible"
        );

        if (disposed) return;

        if (!valid) {
          stopPlayback(
            "This playback session has ended. Start the video again."
          );
        }
      } catch {
        if (!disposed) {
          stopPlayback(
            "Playback was interrupted. Check your connection."
          );
        }
      } finally {
        sending = false;
      }
    }

    const interval = window.setInterval(
      sendHeartbeat,
      30000
    );

    function handleVisibilityChange() {
      void sendHeartbeat();
    }

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      disposed = true;

      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [
    source,
    playing,
    lessonId,
    beatAction,
    stopPlayback,
  ]);

  if (status === null) return null;

  if (
    status === "uploading" ||
    status === "processing"
  ) {
    return (
      <div
        role="status"
        className="flex aspect-video w-full
        flex-col items-center justify-center
        gap-4 bg-slate-950 px-6 text-center"
      >
        <Film className="size-9 text-muted-foreground" />

        <div>
          <h3 className="font-medium text-white">
            Video is being prepared
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            This lesson will be available shortly.
          </p>
        </div>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <PlayerError
        message="This video is currently unavailable."
      />
    );
  }

  return (
    <>
      {error ? (
        <PlayerError
          message={error}
          pending={pending}
          onRetry={() => void startPlayback(false)}
        />
      ) : source?.type === "hls" ? (
        <HlsPlayer
          stream={source.stream}
          mark={source.mark}
          title={title}
          onError={stopPlayback}
          onPlayingChange={setPlaying}
        />
      ) : source?.type === "iframe" ? (
        <IframePlayer
          src={source.src}
          title={title}
          allowedOrigins={allowedIframeOrigins}
        />
      ) : (
        <div
          className="relative aspect-video w-full
          overflow-hidden bg-slate-950"
        >
          {coverId && (
            <Image
              src={`/cover/${encodeURIComponent(coverId)}`}
              alt=""
              fill
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 75vw"
              className="object-cover opacity-80"
            />
          )}

          <button
            type="button"
            disabled={pending}
            onClick={() => void startPlayback(false)}
            aria-label={`Play ${title}`}
            className="absolute inset-0 flex size-full
            items-center justify-center bg-black/20
            focus-visible:outline-2
            focus-visible:outline-inset
            focus-visible:outline-white"
          >
            <span
              className="flex size-16 items-center
              justify-center rounded-full
              border border-white/40 bg-black/45
              backdrop-blur-lg"
            >
              {pending ? (
                <LoaderCircle
                  className="size-7 animate-spin text-white"
                />
              ) : (
                <Play
                  className="ml-1 size-7 fill-white text-white"
                />
              )}
            </span>
          </button>
        </div>
      )}

      <DeviceTakeoverDialog
        open={busy}
        pending={pending}
        onConfirm={() => void startPlayback(true)}
        onCancel={() => setBusy(false)}
      />
    </>
  );
}

export default function VideoPlayer(
  props: VideoPlayerProps
) {
  return (
    <VideoSession
      key={props.lessonId}
      {...props}
    />
  );
}