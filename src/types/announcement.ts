export interface Announcement {
    id: string;
    title: string;
    body: string;
    at: string;
    course: string | null;
}

export interface AnnouncementFormData {
    title: string;
    body: string;
    courseId: string;
    email?: boolean;
}

export interface AnnouncementCourse {
    id: string;
    title: string;
}

export interface AnnouncementListProps {
    announcements: Announcement[];
}

export interface AnnouncementSettings {
    newsByEmail: boolean;
}