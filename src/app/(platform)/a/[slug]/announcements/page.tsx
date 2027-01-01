import type { Metadata } from "next"

import AnnouncementEditor from "@/components/staff/announcements/announcement-editor"
import AnnouncementTable from "@/components/staff/announcements/announcement-table"

import PageHeader from "@/components/shared/page-header"

import { requireAcademy } from "@/lib/auth"
import { getAnnouncements } from "@/lib/announcements"
import { getAcademyCourses } from "@/lib/courses"

import {
  publishNewsAction,
  removeNewsAction,
} from "../actions"

// Backend imports in these pages assume matching server helpers.
// Keep the original repository's require... guards and database
// queries wherever their exported names differ.

export const metadata: Metadata = {
  title: "Announcements",
  description: "Manage academy announcements and course updates.",
}

interface AnnouncementsPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function AnnouncementsPage({
  params,
}: AnnouncementsPageProps) {
  const { slug } = await params

  const { academy } = await requireAcademy(slug, "news")

  const [announcements, courses] = await Promise.all([
    getAnnouncements(academy.id),
    getAcademyCourses(academy.id),
  ])

  const courseOptions = courses.map((course) => ({
    id: course.id,
    title: course.title,
  }))

  const announcementItems = announcements.map((item) => ({
    id: item.id,
    title: item.title,
    body: item.body,
    at: item.at,
    course: item.course ?? null,
  }))

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <PageHeader
        title="Announcements"
        description="Share academy updates, course information and important notices with students."
      />

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-5">
          <AnnouncementTable
            announcements={announcementItems}
            removeAction={removeNewsAction.bind(null, slug)}
          />
        </div>

        <aside className="min-w-0 xl:sticky xl:top-24">
          <AnnouncementEditor
            courses={courseOptions}
            action={publishNewsAction.bind(null, slug)}
          />
        </aside>
      </div>
    </div>
  )
}