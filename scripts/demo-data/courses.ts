export type DemoCourseLevel = "beginner" | "intermediate" | "advanced";
export type DemoCourseStatus = "published" | "draft";

export interface DemoLesson {
  id: string;
  title: string;
  durationSeconds: number;
  summary: string;
  body: string;
}

export interface DemoSection {
  id: string;
  title: string;
  lessons: DemoLesson[];
}

export interface DemoCourse {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  level: DemoCourseLevel;
  kind: "course";
  status: DemoCourseStatus;
  instructor: string;
  cover: string;
  priceCents: number | null;
  priceLabel: string | null;
  certificate: boolean;
  open: boolean;
  outcomes: string[];
  prerequisites: string[];
  updatedAt: string;
  createdAt: string;
  sections: DemoSection[];
  enrollmentsCount: number;
  completedCount: number;
  completionRate: number;
}

function buildSections(slug: string, topics: string[]): DemoSection[] {
  return topics.map((topic, sIdx) => ({
    id: `${slug}-s${sIdx + 1}`,
    title: topic,
    lessons: [1, 2, 3].map((lNum) => ({
      id: `${slug}-s${sIdx + 1}-l${lNum}`,
      title: `${topic} — Part ${lNum}`,
      durationSeconds: 420 + (sIdx * 60 + lNum * 90),
      summary: `Practical walkthrough covering core concepts and exercises for ${topic.toLowerCase()}.`,
      body: `This text-based lesson explores ${topic.toLowerCase()} (part ${lNum}). Review the key concepts, work through the guided example, and complete the review checkpoint before moving on.`,
    })),
  }));
}

export const DEMO_INSTRUCTORS = [
  "Dr. Maya Patel",
  "Daniel Brooks",
  "Elena Alvarez",
] as const;

export const DEMO_COURSES: DemoCourse[] = [
  {
    id: "course-01",
    slug: "full-stack-web-development",
    title: "Full Stack Web Development",
    summary: "Build modern full-stack web applications with TypeScript, APIs, and databases.",
    description:
      "Master end-to-end web engineering from responsive frontend interfaces to REST APIs, authentication, relational modeling, and production deployment.",
    category: "Software Development",
    level: "intermediate",
    kind: "course",
    status: "published",
    instructor: "Daniel Brooks",
    cover: "/images/courses/course-01.webp",
    priceCents: 4900,
    priceLabel: "$49",
    certificate: true,
    open: true,
    outcomes: [
      "Architect clean full-stack TypeScript applications",
      "Design secure REST APIs and relational schemas",
      "Deploy production-ready web services",
    ],
    prerequisites: ["Basic HTML, CSS, and JavaScript"],
    createdAt: "2026-09-12T09:00:00Z",
    updatedAt: "2026-12-20T14:15:00Z",
    sections: buildSections("full-stack-web-development", [
      "Foundations & Tooling",
      "Frontend Architecture",
      "Backend APIs & Validation",
      "Data Modeling & Auth",
      "Testing & Deployment",
    ]),
    enrollmentsCount: 24,
    completedCount: 18,
    completionRate: 75,
  },
  {
    id: "course-02",
    slug: "artificial-intelligence-fundamentals",
    title: "Artificial Intelligence Fundamentals",
    summary: "Understand core AI principles, reasoning, search, and applied model workflows.",
    description:
      "A clear, practical introduction to artificial intelligence covering search algorithms, supervised learning, evaluation metrics, and responsible deployment.",
    category: "Artificial Intelligence",
    level: "beginner",
    kind: "course",
    status: "published",
    instructor: "Dr. Maya Patel",
    cover: "/images/courses/course-02.webp",
    priceCents: null,
    priceLabel: null,
    certificate: true,
    open: true,
    outcomes: [
      "Explain how modern AI systems learn and generalize",
      "Evaluate model performance responsibly",
      "Identify high-value real-world AI use cases",
    ],
    prerequisites: ["None — designed for curious beginners"],
    createdAt: "2026-09-20T09:00:00Z",
    updatedAt: "2026-12-18T11:30:00Z",
    sections: buildSections("artificial-intelligence-fundamentals", [
      "What Is Artificial Intelligence?",
      "Data, Features & Labels",
      "Core Learning Paradigms",
      "Evaluation & Safety",
    ]),
    enrollmentsCount: 21,
    completedCount: 15,
    completionRate: 71,
  },
  {
    id: "course-03",
    slug: "python-programming",
    title: "Python Programming",
    summary: "Learn Python from fundamentals through automation, scripting, and clean OOP.",
    description:
      "Develop strong fluency in Python syntax, data structures, modules, file handling, testing, and practical automation workflows.",
    category: "Software Development",
    level: "beginner",
    kind: "course",
    status: "published",
    instructor: "Daniel Brooks",
    cover: "/images/courses/course-01.webp",
    priceCents: null,
    priceLabel: null,
    certificate: true,
    open: true,
    outcomes: [
      "Write clean, idiomatic Python programs",
      "Work confidently with files, JSON, and APIs",
      "Automate repetitive workflows safely",
    ],
    prerequisites: ["No prior coding experience required"],
    createdAt: "2026-09-25T10:00:00Z",
    updatedAt: "2026-12-22T16:40:00Z",
    sections: buildSections("python-programming", [
      "Python Basics",
      "Control Flow & Functions",
      "Data Structures",
      "Files, Modules & Automation",
    ]),
    enrollmentsCount: 19,
    completedCount: 14,
    completionRate: 74,
  },
  {
    id: "course-04",
    slug: "data-science-and-analytics",
    title: "Data Science and Analytics",
    summary: "Turn raw datasets into actionable insights with statistics and visualization.",
    description:
      "Learn exploratory data analysis, statistical reasoning, data cleaning, dashboard design, and executive storytelling with real-world case studies.",
    category: "Data Science",
    level: "intermediate",
    kind: "course",
    status: "published",
    instructor: "Dr. Maya Patel",
    cover: "/images/courses/course-04.webp",
    priceCents: 3900,
    priceLabel: "$39",
    certificate: true,
    open: true,
    outcomes: [
      "Clean and validate messy real-world datasets",
      "Apply core probability and hypothesis testing",
      "Communicate analytical findings clearly",
    ],
    prerequisites: ["Comfort with spreadsheets or basic Python"],
    createdAt: "2026-10-01T08:30:00Z",
    updatedAt: "2026-12-24T10:20:00Z",
    sections: buildSections("data-science-and-analytics", [
      "Exploratory Data Analysis",
      "Data Cleaning Pipelines",
      "Statistical Inference",
      "Visual Storytelling",
      "Capstone Analysis",
    ]),
    enrollmentsCount: 17,
    completedCount: 13,
    completionRate: 76,
  },
  {
    id: "course-05",
    slug: "ui-ux-design-fundamentals",
    title: "UI/UX Design Fundamentals",
    summary: "Design clean, accessible interfaces using research, wireframes, and design systems.",
    description:
      "A practical studio course covering user research, information architecture, typography, spacing, wireframing, prototyping, and accessibility.",
    category: "Design",
    level: "beginner",
    kind: "course",
    status: "published",
    instructor: "Elena Alvarez",
    cover: "/images/courses/course-06.webp",
    priceCents: 2900,
    priceLabel: "$29",
    certificate: true,
    open: true,
    outcomes: [
      "Run structured usability discovery sessions",
      "Create clear wireframes and component systems",
      "Evaluate interfaces for contrast and accessibility",
    ],
    prerequisites: ["None"],
    createdAt: "2026-10-05T12:00:00Z",
    updatedAt: "2026-12-21T09:10:00Z",
    sections: buildSections("ui-ux-design-fundamentals", [
      "Human-Centered Research",
      "Wireframing & Flow",
      "Typography & Hierarchy",
      "Design Systems & Accessibility",
    ]),
    enrollmentsCount: 14,
    completedCount: 9,
    completionRate: 64,
  },
  {
    id: "course-06",
    slug: "cybersecurity-essentials",
    title: "Cybersecurity Essentials",
    summary: "Protect modern applications with threat modeling, secure auth, and defense basics.",
    description:
      "Understand common attack vectors, OWASP Top 10 risks, authentication hardening, encryption fundamentals, and incident response readiness.",
    category: "Security",
    level: "intermediate",
    kind: "course",
    status: "published",
    instructor: "Daniel Brooks",
    cover: "/images/academy/featured-course.webp",
    priceCents: 4900,
    priceLabel: "$49",
    certificate: true,
    open: true,
    outcomes: [
      "Identify and mitigate common web vulnerabilities",
      "Apply least-privilege access controls",
      "Respond calmly to security incidents",
    ],
    prerequisites: ["Basic understanding of web technologies"],
    createdAt: "2026-10-10T10:00:00Z",
    updatedAt: "2026-12-19T13:05:00Z",
    sections: buildSections("cybersecurity-essentials", [
      "Security Principles",
      "Web Vulnerabilities",
      "Authentication & Sessions",
      "Defense & Monitoring",
    ]),
    enrollmentsCount: 11,
    completedCount: 7,
    completionRate: 64,
  },
  {
    id: "course-07",
    slug: "machine-learning-with-python",
    title: "Machine Learning with Python",
    summary: "Train, evaluate, and tune supervised and unsupervised ML models in Python.",
    description:
      "Hands-on introduction to regression, classification, clustering, feature engineering, cross-validation, and model interpretability.",
    category: "Artificial Intelligence",
    level: "advanced",
    kind: "course",
    status: "published",
    instructor: "Dr. Maya Patel",
    cover: "/images/courses/course-02.webp",
    priceCents: 6900,
    priceLabel: "$69",
    certificate: true,
    open: true,
    outcomes: [
      "Build reproducible training and evaluation pipelines",
      "Diagnose overfitting and underfitting accurately",
      "Tune models with cross-validation",
    ],
    prerequisites: ["Python Programming", "Basic linear algebra & statistics"],
    createdAt: "2026-10-18T11:00:00Z",
    updatedAt: "2026-12-23T15:30:00Z",
    sections: buildSections("machine-learning-with-python", [
      "Problem Framing & Features",
      "Regression & Classification",
      "Tree-Based Ensembles",
      "Clustering & Dimensionality",
      "Evaluation in Practice",
    ]),
    enrollmentsCount: 9,
    completedCount: 5,
    completionRate: 56,
  },
  {
    id: "course-08",
    slug: "react-and-nextjs-development",
    title: "React and Next.js Development",
    summary: "Build fast, accessible App Router applications with Server Components and actions.",
    description:
      "Deep dive into modern React 19 patterns, Next.js App Router routing, streaming, caching, forms, TypeScript safety, and production performance.",
    category: "Software Development",
    level: "intermediate",
    kind: "course",
    status: "published",
    instructor: "Daniel Brooks",
    cover: "/images/placeholders/course.webp",
    priceCents: 5900,
    priceLabel: "$59",
    certificate: true,
    open: true,
    outcomes: [
      "Compose Server and Client Components effectively",
      "Implement robust forms with Server Actions",
      "Optimize Core Web Vitals and accessibility",
    ],
    prerequisites: ["JavaScript & React fundamentals"],
    createdAt: "2026-10-25T09:30:00Z",
    updatedAt: "2026-12-26T12:00:00Z",
    sections: buildSections("react-and-nextjs-development", [
      "Modern React Mental Model",
      "App Router & Layouts",
      "Mutations & Server Actions",
      "Performance & Production",
    ]),
    enrollmentsCount: 8,
    completedCount: 6,
    completionRate: 75,
  },
  {
    id: "course-09",
    slug: "database-management-and-sql",
    title: "Database Management and SQL",
    summary: "Model normalized schemas, write efficient SQL queries, and optimize indexes.",
    description:
      "Learn relational database theory, joins, window functions, transactions, indexing strategies, and safe schema migrations.",
    category: "Data Science",
    level: "intermediate",
    kind: "course",
    status: "published",
    instructor: "Dr. Maya Patel",
    cover: "/images/courses/course-03.webp",
    priceCents: null,
    priceLabel: null,
    certificate: true,
    open: true,
    outcomes: [
      "Design clean normalized relational schemas",
      "Write expressive analytical SQL with window functions",
      "Diagnose slow queries with execution plans",
    ],
    prerequisites: ["Basic technical literacy"],
    createdAt: "2026-11-02T14:00:00Z",
    updatedAt: "2026-12-25T10:15:00Z",
    sections: buildSections("database-management-and-sql", [
      "Relational Modeling",
      "Core SQL & Joins",
      "Aggregations & Windows",
      "Transactions & Indexing",
    ]),
    enrollmentsCount: 7,
    completedCount: 5,
    completionRate: 71,
  },
  {
    id: "course-10",
    slug: "digital-marketing-fundamentals",
    title: "Digital Marketing Fundamentals",
    summary: "Plan measurable digital campaigns across content, SEO, email, and analytics.",
    description:
      "Build practical marketing fluency including positioning, audience research, search visibility, editorial planning, and conversion reporting.",
    category: "Marketing",
    level: "beginner",
    kind: "course",
    status: "published",
    instructor: "Elena Alvarez",
    cover: "/images/courses/course-05.webp",
    priceCents: 2900,
    priceLabel: "$29",
    certificate: true,
    open: true,
    outcomes: [
      "Structure clear go-to-market campaign briefs",
      "Measure acquisition and retention responsibly",
      "Create consistent editorial content calendars",
    ],
    prerequisites: ["None"],
    createdAt: "2026-11-08T10:00:00Z",
    updatedAt: "2026-12-27T11:45:00Z",
    sections: buildSections("digital-marketing-fundamentals", [
      "Strategy & Audience",
      "Content & SEO Basics",
      "Lifecycle Channels",
      "Analytics & Iteration",
    ]),
    enrollmentsCount: 6,
    completedCount: 4,
    completionRate: 67,
  },
  {
    id: "course-11",
    slug: "cloud-computing-with-aws",
    title: "Cloud Computing with AWS",
    summary: "Architect resilient, cost-aware cloud workloads using core AWS services.",
    description:
      "Draft curriculum covering IAM, compute, object storage, VPC networking, observability, and cost governance on AWS.",
    category: "Cloud & Infrastructure",
    level: "advanced",
    kind: "course",
    status: "draft",
    instructor: "Daniel Brooks",
    cover: "/images/placeholders/academy.webp",
    priceCents: 7900,
    priceLabel: "$79",
    certificate: true,
    open: false,
    outcomes: [
      "Design secure multi-tier cloud architectures",
      "Apply IAM least-privilege policies",
      "Monitor uptime and manage cloud spend",
    ],
    prerequisites: ["Linux & networking basics"],
    createdAt: "2026-11-20T09:00:00Z",
    updatedAt: "2026-12-28T09:00:00Z",
    sections: buildSections("cloud-computing-with-aws", [
      "Cloud Foundations & IAM",
      "Compute & Storage",
      "Networking & Security",
      "Observability & Cost",
    ]),
    enrollmentsCount: 0,
    completedCount: 0,
    completionRate: 0,
  },
  {
    id: "course-12",
    slug: "data-structures-and-algorithms",
    title: "Data Structures and Algorithms",
    summary: "Build strong algorithmic problem-solving skills with complexity analysis.",
    description:
      "Draft curriculum exploring arrays, trees, graphs, dynamic programming, and clear runtime trade-offs for technical engineering.",
    category: "Software Development",
    level: "advanced",
    kind: "course",
    status: "draft",
    instructor: "Dr. Maya Patel",
    cover: "/images/placeholders/video.webp",
    priceCents: 4900,
    priceLabel: "$49",
    certificate: true,
    open: false,
    outcomes: [
      "Analyze time and space complexity confidently",
      "Select appropriate data structures for real workloads",
      "Solve graph and dynamic programming problems methodically",
    ],
    prerequisites: ["Python Programming or equivalent"],
    createdAt: "2026-11-28T13:00:00Z",
    updatedAt: "2026-12-29T17:15:00Z",
    sections: buildSections("data-structures-and-algorithms", [
      "Complexity & Linear Structures",
      "Trees & Heaps",
      "Graphs & Search",
      "Dynamic Programming",
    ]),
    enrollmentsCount: 0,
    completedCount: 0,
    completionRate: 0,
  },
];

export function countCourseLessons(course: DemoCourse): number {
  return course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
}

export function countCourseSeconds(course: DemoCourse): number {
  return course.sections.reduce(
    (acc, s) => acc + s.lessons.reduce((lAcc, l) => lAcc + l.durationSeconds, 0),
    0
  );
}
