# English Hunt 🎯

> **An interactive English Learning Management System (LMS) + multi-tenant Institute Management workspace.**
> Built for learners in Bangladesh to learn English fearlessly.
> Created by **Hasib Hasan** with guidance from **Manik Sir**.

English Hunt started as a course-selling site and has grown into a full learning ecosystem with two major parts:

1. **Student LMS** — courses, lessons, progress, quizzes, vocabulary, sentence practice, payments, dashboard, and AI assistance.
2. **Institute Management (Phase 3)** — a multi-tenant workspace for coaching centers / schools: admissions, batches, routine, attendance, finance, exams, results, announcements, audit logs, and a student/guardian portal.

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 7, Tailwind CSS 4, React Router 7, Framer Motion 12 |
| **Backend** | Express 5, Prisma 6, Zod 4, Node.js (ESM) |
| **Database** | SQLite (development/current) — swappable to PostgreSQL for production |
| **Auth** | JWT access + refresh token rotation, bcryptjs |
| **AI** | Google Gemini 2.0 Flash |
| **API Docs** | Swagger (swagger-jsdoc + swagger-ui-express) |
| **Frontend UX** | Chart.js, Framer Motion, Swiper, tsparticles, SweetAlert2, html2canvas, use-sound |
| **Testing** | Vitest + Supertest (backend), Vitest (frontend unit), Playwright (E2E) |
| **Logging** | Winston |
| **Security** | Helmet, CORS, express-rate-limit, HMAC-verified payment webhooks |
| **Package Manager** | pnpm |

---

## ✨ Key Features

### Student Learning
- **Course catalog** with pagination, filters, course detail, curriculum and enrollment.
- **Learning player** with free-preview lessons, lesson locking, and resume-where-you-left-off.
- **Server-scored quizzes** with attempt resume, autosave, idempotent submit, and attempt history.
- **Vocabulary** with daily word, saved words, related words, practice, and spaced-repetition review.
- **Sentence Builder** — arrange / fill-blank / correction / formation / grammar with server validation.
- **Unified learning progress** aggregating lessons, vocabulary, sentences, and quizzes.
- **Payments** with free enrollment, manual/gateway callback verification, and payment history.
- **Dashboard & profile**, notifications, self-evaluation charts, learning journey, ID card generator.
- **AI assistant** (Gemini) with bilingual (Bangla/English) support.

### Institute Management (Phase 3, multi-tenant)
- **Onboarding** creates institution + OWNER membership + main branch + academic year.
- **Roles & permissions**: OWNER, ADMIN, BRANCH_MANAGER, TEACHER, ACCOUNTANT, RECEPTIONIST, STUDENT, GUARDIAN.
- **Students & guardians**: admission, profiles, status transitions, batch enrollment, guardian links, bulk import/export.
- **Staff** directory with membership-backed profiles and workload.
- **Academics**: academic years, classes, subjects, classrooms.
- **Batches, routine & sessions** with conflict detection and bulk session generation.
- **Attendance** register, bulk marking, correction history, and summaries.
- **Finance**: fee structures, assignments, invoices, manual payments (cash/bKash/Nagad/bank), receipts, refunds, dues/collection reports, expenses.
- **Examinations & results**: exams, subjects, marks grid (absent/exempt), configurable grade scales, result generation, merit list, draft → published workflow.
- **Announcements** with audience targeting, **reports** with CSV export, **immutable audit log**, and a **student/guardian portal**.

---

## 🏗️ Architecture

```
Browser (React 19 / Vite)
  ├─ AuthContext (JWT access + refresh in localStorage)
  └─ InstituteProvider (active institution + branch, persisted)
        └─ /institute/* workspace (role-aware navigation)
              └─ api() client + X-Institution-Id / X-Branch-Id headers

Express 5  /api/v1
  └─ authenticate → resolveTenant → requireStaff → requirePermission
        → controller → service → Prisma → SQLite / PostgreSQL
```

- **Multi-tenancy:** the tenant is resolved from the authenticated user's `InstitutionMembership`, never from the client-supplied ID alone. Cross-tenant access returns `404` to avoid existence leaks.
- **Permissions:** a `module.action` catalogue (`backend/src/config/permissions.js`) plus per-role templates and per-membership grants. STUDENT/GUARDIAN are portal-only and blocked from staff route groups.
- **LMS ↔ Institute:** `Batch` can link to a global `Course`, so existing learning progress is reused instead of duplicated.

See [`docs/PHASE3_ARCHITECTURE.md`](./docs/PHASE3_ARCHITECTURE.md) for the full model.

---

## 📁 Project Structure

```
english-hunt/
├── frontend/                     # React SPA (Vite)
│   ├── src/
│   │   ├── components/           # common, course, features, practice, Quiz, ui, institute
│   │   ├── pages/                # 20 public/student pages + 19 institute pages
│   │   ├── layout/               # Navbar, Footer, InstituteLayout
│   │   ├── hooks/                # useXP, useSpeech, useQuizLogic, usePractice
│   │   ├── services/             # 20 API clients (LMS + institute)
│   │   ├── context/              # AuthContext, InstituteContext
│   │   ├── Data/                 # Static marketing content
│   │   ├── routes/               # Lazy-loaded AppRoutes
│   │   └── App.jsx / main.jsx
│   ├── e2e/                      # Playwright specs (10 tests)
│   ├── vite.config.js
│   └── package.json
│
├── backend/                      # Express REST API
│   ├── src/
│   │   ├── app.js                # Express app + route mounting
│   │   ├── config/               # env, db, swagger, permissions
│   │   ├── controllers/          # 31 request handlers
│   │   ├── services/             # 33 business-logic services
│   │   ├── routes/               # 34 route files
│   │   ├── middlewares/          # auth, tenant, validate, rateLimit, error
│   │   ├── validators/           # Zod schemas
│   │   └── utils/                # jwt, hash, response, paginate, logger
│   ├── prisma/                   # schema (57 models, 29 enums), seed, migrations
│   ├── tests/                    # Vitest + Supertest (46 tests)
│   └── package.json
│
├── docs/                         # Analysis, phase reports, API & deploy guides (Bengali)
├── ENGLISH_HUNT_MASTER_PRODUCT_PLAN.md
├── pnpm-lock.yaml
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18
- pnpm (`npm i -g pnpm`)

### 1. Install dependencies

```bash
cd frontend && pnpm install
cd ../backend && pnpm install
```

### 2. Environment variables

**`frontend/.env`**
```env
VITE_API_URL=http://localhost:5000/api/v1
```

**`backend/.env`**
```env
PORT=5000
NODE_ENV=development
DATABASE_URL="file:./dev.db"

JWT_SECRET=replace-with-a-strong-secret
JWT_REFRESH_SECRET=replace-with-a-strong-secret
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d

# Optional — AI chat / sentence generation
GEMINI_API_KEY=your-gemini-api-key

# Optional — required before online payments can be initiated/verified
PAYMENT_WEBHOOK_SECRET=your-payment-hmac-secret

CLIENT_URL=http://localhost:5173
```

`PAYMENT_WEBHOOK_SECRET` is required for online payments. Leave it empty when no gateway is configured — paid checkout returns `503` and paid enrollment stays blocked.

### 3. Set up the database and run

```bash
# Backend
cd backend
pnpm db:push        # sync Prisma schema -> SQLite
pnpm db:seed        # demo admin/teacher/student + courses/data
pnpm dev            # http://localhost:5000

# Frontend (new terminal)
cd frontend
pnpm dev            # http://localhost:5173
```

The Vite dev server proxies `/api`, `/chat`, and `/uploads` to `http://localhost:5000`.

### Demo accounts (after `pnpm db:seed`)

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@englishhunt.com` | `Admin@123` |
| Teacher | `teacher@englishhunt.com` | `Teacher@123` |
| Student | `student@englishhunt.com` | `Student@123` |

The seed is idempotent and creates sample courses, lessons, a free enrollment, progress, notifications, journey entries, reviews, vocabulary, sentence practices, a published quiz, and demo saved/review words.

---

## 🛠️ Available Scripts

### Backend
| Command | Description |
|---------|-------------|
| `pnpm dev` | Start with nodemon |
| `pnpm start` | Start production server |
| `pnpm db:push` | Push Prisma schema to the database |
| `pnpm db:generate` | Generate Prisma client |
| `pnpm db:migrate` | Create/apply migrations |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm db:seed` | Seed demo data |
| `pnpm test` | Run backend tests |
| `pnpm test:watch` | Watch mode |

### Frontend
| Command | Description |
|---------|-------------|
| `pnpm dev` | Start Vite dev server |
| `pnpm build` | Production build |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run unit tests (Vitest) |
| `pnpm e2e` | Run Playwright E2E |

---

## 🗺️ Frontend Routes

### Public & Student
| Path | Page |
|------|------|
| `/` | Home |
| `/about` | About |
| `/courses` | Course catalog |
| `/course/:slug` | Course detail |
| `/contact` | Contact |
| `/resources` | Learning resources hub |
| `/privacy` | Privacy policy |
| `/auth`, `/login`, `/register` | Auth |
| `/self-evaluator` | Self evaluation |
| `/journey` | Learning journey |
| `/practice` 🔒 | Vocabulary practice hub |
| `/quiz-section` 🔒 | Vocabulary quiz game |
| `/dashboard` 🔒 | Student dashboard |
| `/profile` 🔒 | Student profile |
| `/learn/:courseId` 🔒 | Learning player |
| `/learn/:courseId/:lessonId` 🔒 | Direct lesson view |
| `/vocabulary` 🔒 | Vocabulary |
| `/sentence-builder` 🔒 | Sentence builder |
| `/quizzes` 🔒 | Quizzes |
| `/learning-progress` 🔒 | Unified progress |
| `/id-generator` 🔒 | ID card generator |
| `*` | 404 NotFound |

### Institute Workspace (🔒 authenticated)
| Path | Page |
|------|------|
| `/institute/onboarding` | Create institution |
| `/institute/dashboard` | Staff analytics / portal dashboard |
| `/institute/students`, `/institute/students/:id` | Students list & detail |
| `/institute/guardians` | Guardians |
| `/institute/staff` | Staff |
| `/institute/academics` | Years / classes / subjects / classrooms |
| `/institute/batches`, `/institute/batches/:id` | Batches |
| `/institute/schedules` | Routine & sessions |
| `/institute/attendance` | Attendance |
| `/institute/finance` | Fees / invoices / payments / expenses |
| `/institute/exams`, `/institute/exams/:id` | Exams, marks, results |
| `/institute/announcements` | Announcements |
| `/institute/reports` | Reports |
| `/institute/settings` | Institution settings |
| `/institute/audit` | Audit log |
| `/institute/portal` | Student / guardian portal |

🔒 = protected route.

---

## 🔌 API Overview

Base URL: `http://localhost:5000/api/v1` · Swagger UI: `http://localhost:5000/api-docs`

### LMS endpoints
| Group | Base path | Notes |
|-------|-----------|-------|
| Health | `GET /health` | Health check |
| Auth | `/auth` | register, login, refresh, me, logout |
| Users | `/users` | profile, admin list, update, soft-delete |
| Dashboard | `/dashboard` | aggregated student dashboard |
| Courses | `/courses` | list, by slug/id, create/update/delete |
| Lessons | `/lessons` | lock-aware, free previews |
| Enrollments | `/enrollments` | free activation, paid returns `402` |
| Progress | `/progress` | enrollment-gated lesson progress |
| Payments | `/payments` | initiate, HMAC callback, history |
| Quizzes | `/quizzes` | server-scored attempts, autosave, resume |
| Vocabulary | `/vocabulary` | word bank, saved, review, practice |
| Sentence Practice | `/sentence-practice` | server-validated attempts |
| Learning Progress | `/learning-progress` | unified summary & activity feed |
| Evaluations / Journeys / Reviews | `/evaluations`, `/journeys`, `/reviews` | |
| Notifications / ID Cards / Practice | `/notifications`, `/id-cards`, `/practice` | |
| Media | `/media` | file upload (TEACHER) |
| AI Chat | `POST /chat` | Gemini AI (outside `/api/v1`) |

### Institute endpoints (`X-Institution-Id` required)
| Group | Base path |
|-------|-----------|
| Institutions & memberships | `/institutions` |
| Students | `/students` |
| Guardians | `/guardians` |
| Staff | `/staff` |
| Academics | `/academics` |
| Batches | `/batches` |
| Routine & sessions | `/schedules`, `/sessions` |
| Attendance | `/attendance` |
| Finance | `/fee-structures`, `/fee-assignments`, `/invoices`, `/payments`, `/expenses`, `/reports/dues`, `/reports/collections` |
| Examinations & results | `/examinations`, `/grade-scales` |
| Announcements | `/announcements` |
| Reports | `/reports` |
| Portal | `/portal` |

Response envelope:
```json
{ "success": true, "data": {}, "message": "", "pagination": { "page": 1, "limit": 20, "total": 0, "totalPages": 0 } }
```

The complete endpoint + permission matrix is in [`docs/PHASE3_API_DOCUMENTATION.md`](./docs/PHASE3_API_DOCUMENTATION.md).

---

## 🗄️ Database

Prisma schema: **57 models**, **29 enums** (`backend/prisma/schema.prisma`), grouped by domain:

- **Identity & LMS:** `User`, `RefreshToken`, `Course`, `Lesson`, `Enrollment`, `LessonProgress`, `Quiz`, `QuizQuestion`, `QuizOption`, `QuizAttempt`, `Payment`, `Review`, `Notification`, `IDCard`, `SelfEvaluation`, `LearningJourney`, `PracticeSession`
- **Learning practice:** `Vocabulary`, `SavedVocabulary`, `VocabularyReview`, `VocabularyPracticeAttempt`, `SentencePractice`, `SentenceAttempt`, `LearningActivity`
- **Institute / multi-tenant:** `Institution`, `InstitutionBranch`, `InstitutionMembership`, `AcademicYear`, `AdmissionSession`, `AcademicClass`, `Subject`, `Batch`, `BatchTeacher`, `BatchEnrollment`, `Classroom`, `ClassSchedule`, `ClassSession`, `Attendance`, `AttendanceCorrection`, `StudentProfile`, `GuardianProfile`, `GuardianStudent`, `StaffProfile`
- **Finance:** `FeeStructure`, `StudentFeeAssignment`, `Invoice`, `InvoiceItem`, `InstitutePayment`, `Expense`
- **Exams & comms:** `Examination`, `ExaminationSubject`, `MarksEntry`, `GradeScale`, `GradeBand`, `Result`, `Announcement`, `AuditLog`

Migrations live in `backend/prisma/migrations/`.

---

## 🧪 Testing

```bash
# Backend — 46 integration tests (Vitest + Supertest)
cd backend && pnpm test

# Frontend — 5 unit tests
cd frontend && pnpm test

# Frontend — 10 E2E tests (Playwright: desktop/tablet/mobile)
cd frontend && pnpm e2e
```

Backend test coverage includes auth, courses/lessons, enrollment, progress, dashboard, payments, vocabulary, error handling, learning flows, and Phase 3 tenant/permission security (14 tests). Playwright config resets an `e2e.db`, seeds, and boots backend (5000) + Vite (5173) automatically.

---

## 🔒 Security

- **Helmet** security headers; **CORS** restricted to `CLIENT_URL`.
- **Rate limiting** — general, auth, and chat limiters.
- **JWT** access (1h) + refresh (7d) rotation.
- **bcryptjs** password hashing (10 rounds).
- **Zod** validation on request bodies.
- **Authorization** enforced server-side: role, course ownership, enrollment, lesson lock, tenant membership, role templates, and explicit permissions.
- **Tenant isolation** — membership-verified context, branch restriction, `404` on cross-tenant access, portal-only roles for students/guardians.
- **Payments** — HMAC-verified webhooks; no client-side paid activation; idempotent transactional enrollment.
- **Audit log** — immutable actor/action/before-after/IP trail for institute changes.
- **Errors** — no stack traces in production.

---

## 🤖 AI Features

- Gemini AI chat (`POST /chat`, bilingual).
- AI-generated example sentences for vocabulary.
- AI explanations for quiz answers.

---

## 📚 Documentation

| File | Topic |
|------|-------|
| [`docs/PROJECT_MASTER_DOCUMENTATION.md`](./docs/PROJECT_MASTER_DOCUMENTATION.md) | Full project documentation |
| [`docs/PHASE3_ARCHITECTURE.md`](./docs/PHASE3_ARCHITECTURE.md) | Institute architecture & multi-tenancy |
| [`docs/PHASE3_API_DOCUMENTATION.md`](./docs/PHASE3_API_DOCUMENTATION.md) | Institute API + permission matrix |
| [`docs/PHASE3_DATABASE_DESIGN.md`](./docs/PHASE3_DATABASE_DESIGN.md) | Phase 3 database design |
| [`docs/PHASE3_SECURITY_MODEL.md`](./docs/PHASE3_SECURITY_MODEL.md) | Security model |
| [`docs/PHASE3_DEVELOPMENT_REPORT.md`](./docs/PHASE3_DEVELOPMENT_REPORT.md) | Phase 3 delivery report |
| [`docs/PHASE2_DEVELOPMENT_REPORT.md`](./docs/PHASE2_DEVELOPMENT_REPORT.md) | Phase 2 delivery report |
| [`docs/DATABASE_MIGRATION_GUIDE.md`](./docs/DATABASE_MIGRATION_GUIDE.md) | Migration guide |
| [`docs/deploy-guide.md`](./docs/deploy-guide.md) | Deployment guide (Bengali) |
| [`docs/README.md`](./docs/README.md) | Documentation index |

---

## 🚢 Deployment

- **Frontend → Vercel** (root: `frontend`, build: `pnpm build`, output: `dist`) with `VITE_API_URL`.
- **Backend → Render** (root: `backend`, build: `pnpm install && npx prisma generate`, start: `pnpm start`).
- **Database** — SQLite for development. For production, switch `datasource db { provider = "postgresql" }` and set a managed PostgreSQL `DATABASE_URL`.

Step-by-step instructions: [`docs/deploy-guide.md`](./docs/deploy-guide.md), [`docs/02-deploy-frontend-vercel.md`](./docs/02-deploy-frontend-vercel.md), [`docs/03-deploy-backend-render.md`](./docs/03-deploy-backend-render.md).

---

## 📄 License & Credits

- **License:** ISC
- **Creator:** Hasib Hasan
- **Guidance:** Manik Sir
