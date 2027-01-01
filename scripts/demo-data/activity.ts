export interface DemoActivityDay {
  day: string;
  activeStudents: number;
  seconds: number;
  lessons: number;
}

export function generateDemoActivityDays(endDateStr = "2026-12-31"): DemoActivityDay[] {
  const days: DemoActivityDay[] = [];
  const end = new Date(`${endDateStr}T00:00:00Z`);

  for (let i = 89; i >= 0; i--) {
    const d = new Date(end);
    d.setUTCDate(d.getUTCDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const dow = d.getUTCDay();
    const wave = (Math.sin(i * 0.45) + 1) * 0.5;
    const weekendFactor = dow === 0 || dow === 6 ? 0.65 : 1;
    const activeStudents = Math.max(6, Math.round((14 + wave * 24) * weekendFactor));
    const lessons = Math.round(activeStudents * (1.2 + (i % 3) * 0.35));
    const seconds = activeStudents * (1800 + (i % 5) * 300);

    days.push({
      day: iso,
      activeStudents,
      seconds,
      lessons,
    });
  }

  return days;
}

export const DEMO_ANNOUNCEMENTS = [
  {
    id: "demo-news-1",
    title: "Welcome to the Winter Learning Cohort",
    body: "Explore ten newly published courses across software engineering, AI, data science, design, and marketing.",
    at: "2026-12-28T09:00:00Z",
    course: null,
  },
  {
    id: "demo-news-2",
    title: "New SQL Practice Exercises Added",
    body: "Window functions and query optimization modules in Database Management and SQL now include extra guided text exercises.",
    at: "2026-12-22T14:30:00Z",
    course: "Database Management and SQL",
  },
  {
    id: "demo-news-3",
    title: "UI/UX Accessibility Checklist Available",
    body: "Review the updated contrast and keyboard navigation guidance inside UI/UX Design Fundamentals.",
    at: "2026-12-16T11:15:00Z",
    course: "UI/UX Design Fundamentals",
  },
];

export const DEMO_QUESTIONS = [
  {
    id: "demo-q-1",
    body: "Should I take Python Programming before Artificial Intelligence Fundamentals?",
    at: "2026-12-30T15:20:00Z",
    answered: false,
    courseTitle: "Artificial Intelligence Fundamentals",
    lessonTitle: "What Is Artificial Intelligence? — Part 1",
    author: { id: "demo-student-1", name: "Aarav Sharma", role: "student" as const },
    replies: [],
  },
  {
    id: "demo-q-2",
    body: "How should we structure Server Actions when validating nested form fields?",
    at: "2026-12-29T10:45:00Z",
    answered: true,
    courseTitle: "React and Next.js Development",
    lessonTitle: "Mutations & Server Actions — Part 2",
    author: { id: "demo-student-4", name: "Priya Gupta", role: "student" as const },
    replies: [
      {
        id: "demo-r-1",
        body: "Parse and validate all fields on the server before updating state, then return a typed { ok } or { error } result.",
        at: "2026-12-29T12:05:00Z",
        author: { id: "demo-staff-2", name: "Daniel Brooks", role: "instructor" as const },
      },
    ],
  },
  {
    id: "demo-q-3",
    body: "What is the recommended index strategy for composite foreign keys in Postgres?",
    at: "2026-12-27T08:30:00Z",
    answered: false,
    courseTitle: "Database Management and SQL",
    lessonTitle: "Transactions & Indexing — Part 1",
    author: { id: "demo-student-8", name: "Olivia Moore", role: "student" as const },
    replies: [],
  },
];

export const DEMO_RECENT_ACTIVITY = [
  {
    id: "demo-act-1",
    title: "New student enrolled",
    description: "Aarav Sharma joined Full Stack Web Development",
    at: "2026-12-31T10:15:00Z",
    type: "enrollment" as const,
  },
  {
    id: "demo-act-2",
    title: "Course completed",
    description: "Sophia Miller completed Python Programming",
    at: "2026-12-31T09:40:00Z",
    type: "certificate" as const,
  },
  {
    id: "demo-act-3",
    title: "New discussion question",
    description: "Question posted in Artificial Intelligence Fundamentals",
    at: "2026-12-30T15:20:00Z",
    type: "question" as const,
  },
  {
    id: "demo-act-4",
    title: "Announcement published",
    description: "Welcome to the Winter Learning Cohort",
    at: "2026-12-28T09:00:00Z",
    type: "announcement" as const,
  },
  {
    id: "demo-act-5",
    title: "Course updated",
    description: "Updated lesson notes in Data Science and Analytics",
    at: "2026-12-27T16:10:00Z",
    type: "course" as const,
  },
];
