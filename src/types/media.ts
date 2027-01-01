import type {
    VideoUploadStatus,
    FileStatus,
} from "@/constants/upload-limits";

export type VideoStatus = VideoUploadStatus;

export type {
    FileStatus,
} from "@/constants/upload-limits";

export interface DocumentPageSize {
    width: number;
    height: number;
}

export interface DocumentFile {
    id: string;
    name: string;

    pages: DocumentPageSize[];

    downloadAllowed: boolean;
}

export interface StaffLessonFile {
    id: string;
    name: string;

    size?: number;

    status: FileStatus;

    downloadAllowed: boolean;
}

export interface HlsPlayback {
    stream: string;
    mark: string;
}

export interface IframePlayback {
    src: string;
}

export interface BusyPlayback {
    busy: true;
}

export interface PlaybackError {
    error: string;
}

export type PlayResult =
    | HlsPlayback
    | IframePlayback
    | BusyPlayback
    | PlaybackError;

export type PlaybackSource =
    | {
        type: "hls";
        stream: string;
        mark: string;
    }
    | {
        type: "iframe";
        src: string;
    };

export type PlayAction = (
    lessonId: string,
    takeOver: boolean
) => Promise<PlayResult>;

export type BeatAction = (
    lessonId: string,
    visible: boolean
) => Promise<boolean>;

export type DownloadAction = (
    fileId: string
) => Promise<
    | { path: string }
    | { error: string }
>;

export interface DirectVideoUpload {
    url: string;
    fields: Record<string, string>;
}

export type StartVideoUploadResult =
    | {
        upload: "parts";
    }
    | {
        upload: DirectVideoUpload;
    }
    | {
        error: string;
    };

export interface VideoPartResponse {
    have: number;
    done: boolean;
}

export interface UploadError {
    error: string;
}

export interface FileUploadSuccess {
    ok: boolean;
}

export type StartVideoUploadAction = (
    slug: string,
    lessonId: string,
    fileName: string,
    size: number
) => Promise<StartVideoUploadResult>;

export type CheckVideoAction = (
    slug: string,
    lessonId: string
) => Promise<VideoStatus>;

export interface VideoPlayerState {
    playing: boolean;
    loading: boolean;
    currentTime: number;
    duration: number;
    volume: number;
    muted: boolean;
    speed: number;
    ended: boolean;
}

export type UploadPhase =
    | "idle"
    | "starting"
    | "uploading"
    | "uploaded"
    | "checking"
    | "processing"
    | "ready"
    | "cancelled"
    | "error";

export interface UploadProgress {
    fileName: string;
    fileSize: number;
    uploadedBytes: number;
    progress: number;
    phase: UploadPhase;
    error?: string;
}