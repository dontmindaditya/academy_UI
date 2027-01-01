export interface DemoStudent {
  id: string;
  name: string;
  email: string;
  role: "student";
  status: "active" | "blocked";
  joinedAt: string;
  enrolledCourses: number;
  completedCourses: number;
}

const FIRST_NAMES = [
  "Aarav", "Sophia", "Liam", "Priya", "Noah",
  "Emma", "Rohan", "Olivia", "Ethan", "Ananya",
  "Lucas", "Mia", "Kabir", "Chloe", "Mason",
  "Diya", "Logan", "Hannah", "Arjun", "Grace",
  "Caleb", "Nisha", "Owen", "Zoe", "Vikram",
];

const LAST_NAMES = [
  "Sharma", "Miller", "Patel", "Davis", "Wilson",
  "Gupta", "Moore", "Taylor", "Anderson", "Thomas",
];

export const DEMO_STUDENTS: DemoStudent[] = Array.from({ length: 50 }, (_, i) => {
  const first = FIRST_NAMES[i % FIRST_NAMES.length];
  const last = LAST_NAMES[i % LAST_NAMES.length];
  const dayOffset = (i * 2) % 85;
  const date = new Date("2026-12-30T12:00:00Z");
  date.setUTCDate(date.getUTCDate() - dayOffset);

  return {
    id: `demo-student-${i + 1}`,
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}${i + 1}@example.test`,
    role: "student",
    status: "active",
    joinedAt: date.toISOString(),
    enrolledCourses: 1 + (i % 4),
    completedCourses: i % 3 === 0 ? 1 : 0,
  };
});

export const DEMO_STAFF = [
  {
    id: "demo-staff-1",
    name: "Dr. Maya Patel",
    email: "maya.patel@scholaroak.example",
    role: "instructor" as const,
    status: "active" as const,
  },
  {
    id: "demo-staff-2",
    name: "Daniel Brooks",
    email: "daniel.brooks@scholaroak.example",
    role: "instructor" as const,
    status: "active" as const,
  },
  {
    id: "demo-staff-3",
    name: "Elena Alvarez",
    email: "elena.alvarez@scholaroak.example",
    role: "instructor" as const,
    status: "active" as const,
  },
];
