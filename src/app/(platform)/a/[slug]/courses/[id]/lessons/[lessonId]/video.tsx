import VideoUpload from "@/components/staff/lessons/video-upload"

import {
  startUpload,
  checkVideo,
  removeVideo,
} from "../../../actions"

type VideoStatus =
  | "uploading"
  | "processing"
  | "ready"
  | "failed"
  | null

interface VideoProps {
  slug: string
  lessonId: string
  initialStatus: VideoStatus
}

export default function Video({
  slug,
  lessonId,
  initialStatus,
}: VideoProps) {
  return (
    <VideoUpload
      slug={slug}
      lessonId={lessonId}
      initialStatus={initialStatus}
      startUploadAction={startUpload}
      checkVideoAction={checkVideo}
      removeAction={removeVideo.bind(
        null,
        slug,
        lessonId
      )}
      canManage
    />
  )
}