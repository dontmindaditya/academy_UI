import type { Metadata } from "next";

import AnnouncementEditor from "@/components/staff/announcements/announcement-editor";
import AnnouncementTable from "@/components/staff/announcements/announcement-table";
import MobileAnnouncementDrawer from "@/components/staff/announcements/mobile-announcement-drawer";

import { requireAcademy } from "@/lib/auth";
import { getAnnouncements } from "@/lib/announcements";
import { getAcademyCourses } from "@/lib/courses";

import { publishNewsAction, removeNewsAction } from "../actions";

export const metadata: Metadata = {
  title: "Announcements",
  description: "Manage academy announcements and course updates.",
};

interface AnnouncementsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function AnnouncementsPage({
  params,
}: AnnouncementsPageProps) {
  const { slug } = await params;

  const { academy } = await requireAcademy(slug, "news");

  const [announcements, courses] = await Promise.all([
    getAnnouncements(academy.id),
    getAcademyCourses(academy.id),
  ]);

  const courseOptions = courses.map((course) => ({
    id: course.id,
    title: course.title,
  }));

  const announcementItems = announcements.map((item) => ({
    id: item.id,
    title: item.title,
    body: item.body,
    at: item.at,
    course: item.course ?? null,
  }));

  const publishAction = publishNewsAction.bind(null, slug);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-foreground">
            Announcements
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Share academy updates, course information and important notices with
            students.
          </p>
        </div>

        <MobileAnnouncementDrawer
          courses={courseOptions}
          publishAction={publishAction}
        />
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-5">
          <AnnouncementTable
            announcements={announcementItems}
            removeAction={removeNewsAction.bind(null, slug)}
          />
        </div>

        <aside className="hidden min-w-0 xl:sticky xl:top-6 xl:block">
          <AnnouncementEditor
            courses={courseOptions}
            publishAction={publishAction}
          />
        </aside>
      </div>
    </div>
  );
}
