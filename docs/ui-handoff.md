# Building the UI

For someone who builds or replaces the screens. `docs/openapi.yaml` lists the HTTP endpoints. This page lists the rest: what each screen can do and what data it gets.

## How the UI talks to the backend

| Need | How | Where |
|---|---|---|
| Read data | The page (a server component) calls `src/lib` and the database, and passes props down | `page.tsx` files |
| Change data | Next.js server actions | tables below |
| Sign in, passwords, two-step login | HTTP, through `authClient` | `src/lib/auth-client.ts`, OpenAPI |
| Upload files and videos, show pictures, pages and video, download | HTTP | OpenAPI |

So **the UI has to be built inside this repository**: change the components and pages, and keep the actions and `src/lib` as they are. Server actions are not a public API. Their addresses change with each build, so they cannot be called from another app. A separate frontend or a mobile app first needs a JSON API, which does not exist.

### Start

`npm install`, `npm run setup` (needs Docker), `npm run dev`. The first steps are in `README.md`. Mail lands at http://localhost:55492. Before you finish: `npm run check`.

### Rules for the UI

- Keep the `require…()` call at the top of every page, and the arguments of every action. They are the security check.
- Pass a client component only what it shows. Never pass a whole database row, quiz answers before a pass, or a video service id.
- No `dangerouslySetInnerHTML`, and no scripts, fonts or pictures from other sites: the content security policy blocks them.
- Never offer a video download. Keep `controls` off `<video>` and keep the moving email on top of it, in full screen too.
- Use the CSS variables in `src/app/globals.css`. The academy chooses the colours, font and corners.
- No line down one side of a card, quote or reply. Everything works at 360px and by keyboard.

### Calling an action

```ts
type Result = { ok: string } | { error: string }; // both texts can be shown as they are
```

- **Form** actions end in `(previous, formData)`. Bind the arguments before those, then use `ActionForm` or `useActionState`: `<ActionForm action={saveSettings.bind(null, slug)} submit="Save">`.
- **Call** actions are awaited: `await download(fileId)`.
- `→ /path` means that success redirects there and returns nothing. Failure still returns `{ error }`.
- A checkbox is `on` when ticked and missing otherwise. `?` marks a field that may be missing. "May be empty" fields must still be sent.
- Bad ids throw instead of returning `{ error }`, so catch errors around a call.

## Student side (academy host)

Files are under `src/app/site`. "Student" means signed in and active here; staff count too.

### Screens

| Address | Who | Data the page has |
|---|---|---|
| `/` | anyone | academy name, branding, pictures, `courses[]` (card), `feature` (longest course with lesson titles), `quizzes`, `certificate`, `signedIn`, `signupsOpen` |
| `/courses/[course]` | anyone | course, `parts[]` with lesson titles and durations, cover, price, `open` (has access), `asked` (`open` or `declined`), last order status |
| `/login`, `/signup`, `/two-factor`, `/forgot-password`, `/reset-password` | anyone | query: `next`; sign-up also `email`, `invited`; reset `token` |
| `/terms`, `/privacy` | anyone | plain text |
| `/certificate/[code]` | anyone with the code | `studentName`, `courseTitle`, `issuedAt`, `code` |
| `/learn` | student | own courses with `progress {done, total}`, other courses, activity days, last lesson |
| `/learn/[course]` | student | none: sends them to the last or first lesson |
| `/learn/[course]/[lesson]` | student with access | lesson, course, `parts[]`, finished lessons, video status, cover, files with page sizes, quiz, questions, certificate state |
| `/news` | student | up to 50 of `{id, title, body, at, course}` |
| `/account` | student | name, email, certificates, purchases, announcement emails on or off |
| `/no-access` | anyone | academy name |

Course card: `{ id, slug, title, summary, category, level, kind, lessons, seconds, price?, cover? }`. `kind` is `course`, `script` or `tool`. `level` is `all`, `beginner`, `intermediate` or `advanced`. `price` is ready to show.

Quiz: `{ passPercent, questions: [{ id, prompt, options, many }], passed: { score, total } | null, answers }`. `many` means more than one right answer. `answers` is null until the student has passed.

Question: `{ id, body, at, author: { id, name, role }, replies: [the same without replies] }`.

### Lesson actions: `(member)/learn/actions.ts`

| Action | Type | Result and notes |
|---|---|---|
| `play(lessonId, takeOver)` | Call | `{ stream, mark }`: our player, draw `mark` over the picture. `{ src }`: put it in an iframe. `{ busy: true }`: playing on another device, offer `takeOver = true`. Or `{ error }` |
| `beat(lessonId, visible)` | Call | Every 30 seconds while playing. `false` means stop the player |
| `complete(lessonId, done)` | Call | `Result`. A lesson with a quiz is finished only by passing it |
| `answerQuiz(lessonId, answers)` | Call | `answers` is `{ [questionId]: number[] }`, option positions from 0. Gives `{ score, total, passed, wrong: questionId[], answers }` or `{ error }`. 10 tries per hour |
| `download(fileId)` | Call | `{ path }` to open at once, or `{ error }` |
| `askQuestion(lessonId)` | Form | `body` (1 to 3000) |
| `answerQuestion(questionId)` | Form | `body` (1 to 3000) |
| `removeOwn(kind, id)` | Call | `kind`: `question` or `reply` |
| `getCertificate(courseId)` | Call | → `/certificate/[code]` |

### Course page actions: `courses/[course]/actions.ts`

| Action | Type | Result and notes |
|---|---|---|
| `joinAction(courseId, slug)` | Call | For courses open to everyone. → `/learn/[slug]` |
| `askAction(courseId)` | Form | `note` (up to 500, may be empty) |
| `buyAction(courseId)` | Call | → Stripe. Payments are off for now |

### Account actions: `(member)/account/actions.ts`

| Action | Type | Fields |
|---|---|---|
| `saveName` | Form | `name` (1 to 80) |
| `saveNews` | Form | `news` (checkbox) |
| `deleteAccount` | Form | `password`. Students only. → `/` |

## Staff side (staff host)

Files are under `src/app/(platform)`. Everything in `/a/[slug]` needs two-step login and a permission:

| Role | Permissions |
|---|---|
| owner | all |
| admin | all except `billing` |
| instructor | `overview`, `content`, `questions` |
| support | `overview`, `students`, `questions` |

Use `can(role, permission)` from `src/lib/permissions.ts` to hide what someone cannot do.

### Screens

| Address | Permission | Query |
|---|---|---|
| `/a/[slug]` | `overview` | |
| `/a/[slug]/courses`, `/courses/[id]`, `/courses/[id]/lessons/[lessonId]` | `content` | |
| `/a/[slug]/tools` and below: scripts and tools, same screens | `content` | |
| `/a/[slug]/people` | `students` (staff list: `staff`) | `view` = `staff` or `requests`, `q`, `page` |
| `/a/[slug]/people/[userId]` | `students` | |
| `/a/[slug]/questions` | `questions` | `view=all`, `page` |
| `/a/[slug]/announcements` | `news` | |
| `/a/[slug]/branding` | `branding` | |
| `/a/[slug]/domains` | `domains` | |
| `/a/[slug]/settings` | `settings` | |
| `/a/[slug]/audit` | `audit` | `before` |
| `/a/[slug]/sales` | `sales` | `before` |
| `/a/[slug]/billing` | `billing` | `payment` |
| `/login`, `/signup`, `/two-factor`, `/forgot-password`, `/reset-password` | none | `next`, `email`, `token` |
| `/security`, `/academies`, `/academies/new` | signed in | `required` |
| `/invite/[token]`, `/setup/[token]` | the link | |
| `/platform`, `/platform/academies`, `/platform/academies/[id]`, `/platform/plans`, `/platform/audit` | platform admin | `q`, `page`, `before` |

An installation for one academy (`SITE_HOST` is set) has no plans, no new academies and no platform admin. Hide those there.

### Courses and lessons: `a/[slug]/courses/actions.ts`

All need `content` unless noted. The first argument is always `slug`.

| Action | Type | Fields and notes |
|---|---|---|
| `createCourse(slug)` | Form | `title` (2 to 120), `kind?`. → the new course, or its first lesson for a script or tool |
| `saveCourse(slug, courseId)` | Form | `title`, `slug` (3 to 80: a-z, 0-9, hyphen), `summary` (160), `description` (5000), `category` (40), `kind`, `level`. `summary`, `description` and `category` may be empty |
| `setCourseStatus(slug, courseId, status)` | Call | `draft` or `published` |
| `saveCover(slug, courseId)` | Form | `file`: PNG, JPG or WebP under 4 MB |
| `saveCertificate(slug, courseId)` | Form | `certificate` (checkbox) |
| `saveJoining(slug, courseId)` | Form | `open` (checkbox). Needs `sales` |
| `savePrice(slug, courseId)` | Form | `price` such as `49.90`, at least 1.00, or empty for not for sale. Needs `sales` |
| `deleteCourse(slug, courseId)` | Call | → the list |
| `addSection(slug, courseId)` | Form | `title` (2 to 120) |
| `renameSection(slug, sectionId)` | Form | `title` |
| `deleteSection(slug, sectionId)` | Call | |
| `addLesson(slug, courseId, sectionId)` | Form | `title` (2 to 160). → the lesson |
| `saveLesson(slug, lessonId)` | Form | `title`, `body` (20,000, may be empty), `published?` (checkbox) |
| `deleteLesson(slug, courseId, lessonId)` | Call | → the course |
| `moveItem(slug, kind, itemId, by)` | Call | `kind`: `section` or `lesson`. `by`: `1` or `-1`. Returns nothing |
| `startUpload(slug, lessonId, fileName, size)` | Call | `{ upload: "parts" }`, `{ upload: { url, fields } }` or `{ error }`. Then see `POST /a/{slug}/videos/{lesson}` |
| `checkVideo(slug, lessonId)` | Call | `uploading`, `processing`, `ready`, `failed` or null. Ask every 10 seconds |
| `removeVideo(slug, lessonId)` | Call | |
| `removeFile(slug, fileId)` | Call | |
| `setDownload(slug, fileId, on)` | Call | Say that a downloaded file can be shared |
| `saveQuestion(slug, lessonId, questionId or null)` | Form | `prompt` (1 to 500), `option-0` to `option-5` (300 each, at least two), `right-0` to `right-5` (checkboxes, at least one), `explanation` (1000, may be empty) |
| `removeQuestion(slug, questionId)` | Call | |
| `savePassMark(slug, lessonId)` | Form | `pass` (1 to 100) |
| `grantAccess(slug, userId)` | Form | `courseId`, `until` (`YYYY-MM-DD` or empty). Needs `students` |
| `removeAccess(slug, userId, courseId)` | Call | Needs `students` |

### Everything else in an academy: `a/[slug]/actions.ts`

| Action | Permission | Type | Fields and notes |
|---|---|---|---|
| `updateMember(slug, userId)` | `students` | Form | `role?`, `status?` (`active` or `blocked`). `canManage` says who may change whom |
| `inviteStaff(slug)` | `staff` | Form | `email`, `role` (`admin`, `instructor`, `support`) |
| `cancelInvite(slug, inviteId)` | `staff` | Call | |
| `importAction(slug)` | `students` | Form | `list` (one address per line, up to 1000), `courseId` (may be empty), `until` (may be empty) |
| `answerRequestAction(slug, userId, courseId, yes)` | `students` | Call | |
| `deleteStudent(slug, userId)` | `staff` | Call | → the people list. For good, so ask first |
| `removeCertificateAction(slug, id)` | `students` | Call | |
| `answerQuestionAction(slug, questionId)` | `questions` | Form | `body` (1 to 3000) |
| `removePostAction(slug, kind, id)` | `questions` | Call | `kind`: `question` or `reply` |
| `publishNewsAction(slug)` | `news` | Form | `title` (2 to 120), `body` (1 to 5000), `courseId` (may be empty: everyone), `email?` (checkbox) |
| `removeNewsAction(slug, id)` | `news` | Call | |
| `saveBranding(slug)` | `branding` | Form | `primaryColor`, `shellColor` (`#rrggbb`), `font` (`geist`, `figtree`, `grotesk`, `nunito`, `serif`), `corners` (`square`, `soft`, `round`), `tagline`, `heroTitle`, `heroBody`, `aboutTitle`, `aboutBody`, `loginMessage`, `footerText`, `supportEmail`, `emailSenderName`, `showPlatformCredit?`, and up to 8 pairs of `faqQuestion` and `faqAnswer` (repeat both names). Send all of them: this replaces the whole set |
| `uploadImage(slug)` | `branding` | Form | `kind` (`logo`, `icon`, `cover`, `about`), `file` as for a course picture |
| `removeImage(slug, kind)` | `branding` | Call | |
| `saveSettings(slug)` | `settings` | Form | `name` (2 to 80), `signupsOpen?` (checkbox) |
| `saveLegalAction(slug)` | `settings` | Form | `terms`, `privacy` (40,000 each), and the hidden `startName`, `startContact` |
| `addDomain(slug)` | `domains` | Form | `hostname`. Not on a one-academy installation |
| `verifyDomain(slug, domainId)`, `removeDomain(slug, domainId)` | `domains` | Call | |
| `addSenderAction(slug)` | `domains` | Form | `address` |
| `checkSenderAction(slug)`, `removeSenderAction(slug)` | `domains` | Call | |

### Money: `a/[slug]/sales/actions.ts` and `a/[slug]/billing/actions.ts`

Switched off until Stripe keys are set. Until then they answer `{ error }`, except `saveCurrency`.

| Action | Permission | Type | Fields and notes |
|---|---|---|---|
| `connectAction(slug)` | `billing` | Form | `country`. → Stripe |
| `saveCurrency(slug)` | `sales` | Form | `currency` |
| `refundAction(slug, orderId)` | `sales` | Call | |
| `choosePlanAction(slug, planId)` | `billing` | Call | → Stripe, or `Result` |
| `cancelAction(slug, cancel)` | `billing` | Call | `false` takes the cancellation back |
| `portalAction(slug)` | `billing` | Call | → Stripe |

### Getting started: `academies/actions.ts`

| Action | Type | Fields and notes |
|---|---|---|
| `createAcademyAction` | Form | `name` (2 to 80), `slug`, `palette?`. Signed in. → `/a/[slug]` |
| `setupAction(token)` | Form | `name`, `supportEmail`, `palette?`. → `/a/[slug]` |
| `acceptInviteAction(token)` | Call | → `/a/[slug]` |

### Platform admin: `platform/actions.ts`

| Action | Type | Fields and notes |
|---|---|---|
| `setAcademyStatus(academyId, status)` | Call | `active` or `suspended` |
| `setAcademyPlan(academyId)` | Form | `planId` |
| `savePlan(existingId or null)` | Form | `id` (new plans only), `name`, `price`, `currency`, `fee` (percent), `maxStudents`, `maxStaff`, `maxVideos`, `maxVideoGb`, `maxStorageMb`, `sort`, `customDomain?`, `active?` |
