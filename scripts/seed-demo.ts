/**
 * Development-only demo seed script.
 *
 * Usage (run manually):
 *   DEV_DEMO_SEED=true npm run seed:demo
 */
import fs from "node:fs";
import path from "node:path";

import {
  DEMO_ANNOUNCEMENTS,
  DEMO_COURSES,
  DEMO_QUESTIONS,
  DEMO_STAFF,
  DEMO_STUDENTS,
  generateDemoActivityDays,
} from "./demo-data";

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to run seed-demo in production.");
  process.exit(1);
}

if (process.env.DEV_DEMO_SEED !== "true") {
  console.error("Set DEV_DEMO_SEED=true explicitly to run the demo seed script.");
  process.exit(1);
}

const targetAcademy = process.env.DEMO_ACADEMY_SLUG || "demo";
const outPath = path.join(process.cwd(), "scripts", ".demo-seed-snapshot.json");

const snapshot = {
  academy: targetAcademy,
  seededAt: new Date().toISOString(),
  counts: {
    courses: DEMO_COURSES.length,
    publishedCourses: DEMO_COURSES.filter((c) => c.status === "published").length,
    draftCourses: DEMO_COURSES.filter((c) => c.status === "draft").length,
    students: DEMO_STUDENTS.length,
    instructors: DEMO_STAFF.length,
    announcements: DEMO_ANNOUNCEMENTS.length,
    questions: DEMO_QUESTIONS.length,
    activityDays: generateDemoActivityDays().length,
  },
};

fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2), "utf8");
console.log("Demo seed snapshot written (idempotent):", outPath);
console.log(snapshot.counts);
