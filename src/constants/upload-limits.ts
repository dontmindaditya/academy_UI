export const KB = 1024;

export const MB = 1024 * KB;

export const GB = 1024 * MB;

export const UPLOAD_LIMITS = {
    IMAGE_MAX_BYTES: 4 * MB,

    FILE_MAX_BYTES: 25 * MB,

    VIDEO_MAX_BYTES: 2 * GB,

    VIDEO_CHUNK_BYTES: 8 * MB,

    MAX_FILES_PER_LESSON: 10,

    MAX_FILE_NAME_LENGTH: 500,

    VIDEO_STATUS_INTERVAL_MS: 10000,

    FILE_STATUS_INTERVAL_MS: 5000,

    UPLOAD_RETRY_DELAY_MS: 3000,

    MAX_RETRY_ATTEMPTS: 5,
} as const;

export const IMAGE_MIME_TYPES = [
    "image/png",
    "image/jpeg",
    "image/webp",
] as const;

export const IMAGE_ACCEPT =
    "image/png,image/jpeg,image/webp";

export const FILE_STATUSES = [
    "checking",
    "ready",
    "blocked",
] as const;

export const VIDEO_STATUSES = [
    "uploading",
    "processing",
    "ready",
    "failed",
] as const;

export type FileStatus =
    (typeof FILE_STATUSES)[number];

export type VideoUploadStatus =
    (typeof VIDEO_STATUSES)[number] | null;

export const PLAYBACK_LIMITS = {
    HEARTBEAT_INTERVAL_MS: 30000,

    SESSION_EXPIRY_MS: 90000,

    VIDEO_PIECES_PER_10_MINUTES: 400,

    DOCUMENT_PAGES_PER_10_MINUTES: 300,

    DOWNLOAD_LINK_EXPIRY_MS: 300000,

    DOWNLOADS_PER_30_DAYS: 5,
} as const;

export const QUIZ_LIMITS = {
    MAX_ATTEMPTS_PER_HOUR: 10,
    MIN_OPTIONS: 2,
    MAX_OPTIONS: 6,
    MAX_PROMPT_LENGTH: 500,
    MAX_OPTION_LENGTH: 300,
    MAX_EXPLANATION_LENGTH: 1000,
    MIN_PASS_PERCENT: 1,
    MAX_PASS_PERCENT: 100,
} as const;

export function validateImage(
    file: File
): string | null {
    if (file.size === 0) {
        return "The selected image is empty.";
    }

    if (
        !IMAGE_MIME_TYPES.some(
            (type) => type === file.type
        )
    ) {
        return "Use a PNG, JPG or WebP image.";
    }

    if (file.size >= UPLOAD_LIMITS.IMAGE_MAX_BYTES) {
        return "Use an image smaller than 4 MB.";
    }

    return null;
}

export function validateLessonFile(
    file: File,
    existingFiles = 0
): string | null {
    if (existingFiles >= UPLOAD_LIMITS.MAX_FILES_PER_LESSON) {
        return "A lesson can contain up to 10 files.";
    }

    if (file.size === 0) {
        return "The selected file is empty.";
    }

    if (file.size > UPLOAD_LIMITS.FILE_MAX_BYTES) {
        return "Use a file up to 25 MB.";
    }

    if (
        !file.name.trim() ||
        file.name.length > UPLOAD_LIMITS.MAX_FILE_NAME_LENGTH
    ) {
        return "Use a valid file name of up to 500 characters.";
    }

    return null;
}

export function validateVideo(
    file: File
): string | null {
    if (file.size === 0) {
        return "The selected video is empty.";
    }

    if (file.size > UPLOAD_LIMITS.VIDEO_MAX_BYTES) {
        return "Use a video up to 2 GB.";
    }

    return null;
}