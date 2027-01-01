import { formatFileSize } from "@/lib/utils";

import {
    KB,
    MB,
    GB,
} from "@/constants/upload-limits";

export { formatFileSize };

export default formatFileSize;

export function bytesToKB(
    bytes: number
): number {
    if (!Number.isFinite(bytes) || bytes < 0) {
        return 0;
    }

    return bytes / KB;
}

export function bytesToMB(
    bytes: number
): number {
    if (!Number.isFinite(bytes) || bytes < 0) {
        return 0;
    }

    return bytes / MB;
}

export function bytesToGB(
    bytes: number
): number {
    if (!Number.isFinite(bytes) || bytes < 0) {
        return 0;
    }

    return bytes / GB;
}

export function mbToBytes(
    megabytes: number
): number {
    if (
        !Number.isFinite(megabytes) ||
        megabytes < 0
    ) {
        return 0;
    }

    return Math.floor(megabytes * MB);
}

export function gbToBytes(
    gigabytes: number
): number {
    if (
        !Number.isFinite(gigabytes) ||
        gigabytes < 0
    ) {
        return 0;
    }

    return Math.floor(gigabytes * GB);
}

export function formatUploadProgress(
    uploadedBytes: number,
    totalBytes: number
): string {
    const total = Number.isFinite(totalBytes)
        ? Math.max(0, totalBytes)
        : 0;

    const uploaded = Number.isFinite(uploadedBytes)
        ? Math.min(
            Math.max(0, uploadedBytes),
            total
        )
        : 0;

    return `${formatFileSize(
        uploaded
    )} of ${formatFileSize(total)}`;
}

export function getFileExtension(
    fileName: string
): string {
    const index = fileName.lastIndexOf(".");

    if (
        index <= 0 ||
        index === fileName.length - 1
    ) {
        return "";
    }

    return fileName
        .slice(index + 1)
        .toLowerCase();
}

export function getFileTypeLabel(
    fileName: string
): string {
    const extension = getFileExtension(fileName);

    const labels: Record<string, string> = {
        pdf: "PDF document",

        doc: "Word document",
        docx: "Word document",

        xls: "Excel spreadsheet",
        xlsx: "Excel spreadsheet",

        ppt: "Presentation",
        pptx: "Presentation",

        csv: "CSV file",

        txt: "Text document",

        zip: "ZIP archive",

        png: "PNG image",
        jpg: "JPEG image",
        jpeg: "JPEG image",
        webp: "WebP image",

        mp4: "MP4 video",
        webm: "WebM video",
        mov: "QuickTime video",

        mp3: "MP3 audio",
        wav: "WAV audio",

        json: "JSON file",
    };

    return Object.hasOwn(labels, extension)
        ? labels[extension]
        : extension
            ? `${extension.toUpperCase()} file`
            : "File";
}

export function calculateStorageUsage(
    usedBytes: number,
    maxBytes: number
): number {
    if (
        !Number.isFinite(usedBytes) ||
        !Number.isFinite(maxBytes) ||
        maxBytes <= 0
    ) {
        return 0;
    }

    return Math.min(
        100,
        Math.max(
            0,
            Math.round((usedBytes / maxBytes) * 100)
        )
    );
}