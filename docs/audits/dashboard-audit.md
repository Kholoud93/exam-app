# Dashboard Audit — Exam App

**Date:** 2026-11-18  
**Scope:** Read-only assessment of Dashboard UI and API readiness  
**Auth status:** Treated as complete (Proxy + Account APIs). Auth redesign is out of scope.

---

## A. Dashboard Overview

### Layout and shell

| Item | Path | Notes |
|------|------|--------|
| Dashboard layout | `src/app/(dashboard)/layout.tsx` | Sidebar + main content; no client auth guard (Proxy handles route protection) |
| Sidebar | `src/components/dashboard/dashboard-sidebar.tsx` | Role-based nav (student vs admin) from `getAuthUser()` |
| User menu | `src/components/dashboard/user-menu.tsx` | Shows name/email from localStorage; logout clears cookie + user |

### Routes (App Router group `(dashboard)`)

| Route | Role intent | Entry |
|-------|-------------|--------|
| `/dashboard` | Student home | Diploma card grid |
| `/account` | All | Account settings (API-backed) |
| `/diplomas` | Admin list | Diplomas management table |
| `/diplomas/new` | Admin | Create form (stub submit) |
| `/diplomas/[id]` | Admin detail | Detail view |
| `/diplomas/[id]/edit` | Admin | Edit form (stub submit) |
| `/diplomas/[id]/exams` | Student/admin browse | Exam cards from mock frontend list |
| `/exams` | Admin list | Exams management table |
| `/exams/new`, `/exams/[id]`, edit, questions… | Admin | Mock managed exams |
| `/exams/[id]/take`, `/results` | Student take/results | Mock questions + client scoring |
| `/audit-log`, `/audit-log/[id]` | Admin | Mock audit logs |

### Main feature areas

1. **Student dashboard** — diploma cards  
2. **Account** — profile / password / email / delete (**API integrated**)  
3. **Diplomas admin** — list, detail, create/edit UI  
4. **Exams admin** — list, detail, questions CRUD UI  
5. **Take exam / results** — quiz UI + localStorage session  
6. **Audit log** — table + detail + delete/clear UI  

### What is missing as a product concept

- No Dashboard **statistics** UI and **no statistics endpoint** in Swagger.  
- No feature services under `diplomas` / `exams` / `audit-log` / `questions` / `submissions`.  
- No shared Dashboard data hooks (`src/hooks` is empty).

---

## B. Feature Status

| Feature | UI Status | API Status | Data Source | Missing Work |
|---|---|---|---|---|
| Layout + sidebar + user menu | Implemented | Partial (user from localStorage; route auth via Proxy) | `getAuthUser()` / cookie for Proxy | Optional: refresh user menu after profile update without remount |
| Student `/dashboard` diploma grid | Implemented | Not connected | Mock `features/diplomas/data/diplomas.ts` | `GET /api/diplomas`; loading/error/empty; map `image` → UI |
| Account profile / password / email / delete | Implemented | Connected | Account Server Actions + cookie Bearer | Outside Dashboard content scope; already done |
| Admin diplomas list | Implemented | Not connected | Mock diplomas array | `GET /api/diplomas` + server pagination/search |
| Diploma detail / edit / create | Implemented | Not connected | Mock `getDiplomaById`; forms navigate without API | `GET/POST/PUT/DELETE /api/diplomas`, upload for images |
| Diploma exams list | Implemented | Not connected | Mock `frontendExams` (not filtered by diploma) | `GET /api/exams?diplomaId=` |
| Admin exams list | Implemented | Not connected | Mock `managedExams` | `GET /api/exams` |
| Exam detail / CRUD | Implemented | Not connected | Mock managed exams; form stubs | Exams CRUD endpoints |
| Questions CRUD UI | Implemented | Not connected | Embedded mock questions | Questions endpoints |
| Take exam | Implemented | Not connected | Mock `exam-questions` + sessionStorage | `GET` questions + `POST /api/submissions` |
| Exam results | Implemented | Not connected | Client `score-exam` + sessionStorage | `GET /api/submissions/{id}` analytics |
| Audit log list / detail / delete / clear | Implemented | Not connected | Mock `audit-logs.ts` | Admin audit-log endpoints; remap types |
| Dashboard statistics | Not present | N/A | N/A | No Swagger stats endpoint — do not invent |
| Admin users list / seed / immutable toggles | No dedicated UI | Not connected | N/A | Optional later; endpoints exist in Swagger |

**Legend**

- **UI Status:** visual screens/components exist  
- **API Status:** real Backend calls for that feature  
- **Data Source:** where values come from today  

---

## C. API Integration

### Already used by the app (verified in code)

| Method | Endpoint | Used by |
|--------|----------|---------|
| Auth set | `/api/auth/*` | Auth services (completed) |
| `GET/PATCH` | `/api/users/profile` | Account |
| `POST` | `/api/users/change-password` | Account |
| `POST` | `/api/users/email/request`, `/email/confirm` | Account |
| `DELETE` | `/api/users/account` | Account |

Pattern: Server Actions + read HttpOnly cookie + `Authorization: Bearer …` (see `account.service.ts`).  
`src/lib/axios.ts` has **no** global Bearer interceptor.

### Dashboard-related endpoints in Swagger (not integrated)

| Area | Endpoints |
|------|-----------|
| Upload | `POST /api/upload` |
| Diplomas | `GET/POST /api/diplomas`, `GET/PUT/DELETE /api/diplomas/{id}` |
| Exams | `GET/POST /api/exams`, `GET/PUT/DELETE /api/exams/{id}` |
| Questions | `GET/POST /api/questions/exam/{examId}`, bulk, `GET/PUT/DELETE /api/questions/{id}`, `POST /api/questions` |
| Submissions | `POST /api/submissions`, `GET /api/submissions`, `GET /api/submissions/{id}` |
| Audit | `GET/DELETE /api/admin/audit-logs`, `GET/DELETE /api/admin/audit-logs/{id}` |
| Admin extras | `GET /api/admin/users`, `POST /api/admin/seed`, `PATCH .../immutable` |

**Do not invent** a dashboard overview/stats API — none appears in Swagger.

### Contract mismatches to plan for (UI vs API)

| UI / local type | API (Swagger) |
|-----------------|---------------|
| `imageSrc` | `image` |
| `durationMinutes` | `duration` |
| Question `title` / answer `body` | `text` |
| Exam `status` / `availability` | Not on Exam schema (has `immutable`) |
| Audit mock shape (`title`, nested `user`) | `AdminAuditLog` actor\* / `metadata` / enums |
| Slug ids (`ai-ml`, `html`) | UUID ids |
| Client PAGE_SIZE 20 over full arrays | Server `page` / `limit` (default 12) |

---

## D. Code Quality Findings

### Critical

| Finding | Path | Why |
|---------|------|-----|
| Dashboard domain data is almost entirely mock while UI looks production-ready | `features/*/data/*`, dashboard pages | Easy to mistake UI for finished API integration |
| Mutations are stubs (navigate / local state only) | `diploma-form.tsx`, `exam-form.tsx`, question/audit delete flows | Users believe data was saved |

### High

| Finding | Path | Why |
|---------|------|-----|
| No diplomas/exams/questions/submissions/audit services | `src/features/*` | No reusable API layer for Dashboard |
| Two parallel exam models | `managed-exams.ts` vs `frontend-exams.ts` | Confusing student vs admin paths; diploma exams ignore real diploma linkage |
| Take/results scored only on the client | `score-exam.ts`, `exam-session-storage.ts` | Diverges from `POST/GET /api/submissions` |
| Types shaped for mocks, not Swagger | `diploma.types.ts`, `managed-exam.types.ts`, `audit-log.types.ts` | Integration will require careful mapping |

### Medium

| Finding | Path | Why |
|---------|------|-----|
| Client-side filter/sort/pagination over static arrays | `diplomas-management.tsx`, `exams-management.tsx`, `audit-logs-management.tsx` | Must move to API query params when integrating |
| Sparse route loading/error UI | `exams/loading.tsx`, `exams/[id]/error.tsx` | Minimal placeholders; most routes have none |
| No empty/loading/error states for list fetches | Dashboard pages | Expected once API is wired |
| Duplicated Bearer + cookie access pattern | Will grow if each feature copies `account.service.ts` | Prefer the same Server Action + cookie pattern; extract only when duplication hurts |

### Low

| Finding | Path | Why |
|---------|------|-----|
| Large presentational management components | `*-management.tsx` | Readable enough for now; split later if needed |
| Many small breadcrumb/header/modal files | `components/dashboard/*` | Fine for UI composition; not a blocker |
| Placeholder exam loading/error copy | `loading.tsx` / `error.tsx` | Polish later |

---

## E. Recommended Implementation Order

1. **Diplomas read (list)** — student dashboard + admin list foundation  
2. **Diploma detail by id**  
3. **Diploma create/update/delete** (+ `POST /api/upload` when images are required)  
4. **Exams list** (optional `diplomaId` filter)  
5. **Exam detail + CRUD**  
6. **Questions read + CRUD**  
7. **Take exam + submissions + results**  
8. **Audit logs** (type remap + admin endpoints)  
9. **Optional admin extras** (immutable toggles, users, seed) — only if product requires them  

Dependencies: exams need diploma ids from the API; questions need exam ids; submissions need real question/answer ids; audit is independent but admin-only.

---

## F. Next Micro Assignment

### Assignment title

Create Diplomas API types and `getDiplomas()` service

### Objective

Add Swagger-aligned diploma list types and a Server Action that calls `GET /api/diplomas` with the HttpOnly cookie Bearer token (same pattern as Account), **without** wiring the UI yet.

### Why it is the right next step

- Dashboard home and admin diplomas both depend on diploma list data.  
- Account already proved the cookie + Server Action + Axios pattern.  
- Types + one read function is the smallest safe foundation before changing pages.  
- Avoids inventing stats or touching Auth/Proxy.

### Minimum files involved

1. `src/features/diplomas/types/diploma.types.ts` (extend or add API-aligned types; keep UI mapping explicit)  
2. `src/features/diplomas/services/diplomas.service.ts` (**new**) — `getDiplomas(params?)`

Two files are needed: types for the contract, service for the call. Do not edit pages in this assignment.

### Beginner-friendly outline

```ts
// diplomas.service.ts  ("use server")
// 1. Read AUTH_COOKIE_NAME from cookies()
// 2. GET /api/diplomas?page&limit&search... with Authorization: Bearer <token>
// 3. Support both { payload: { data, metadata } } and documented shapes carefully
// 4. Return { data, metadata } or throw clear errors (401 → Unauthorized)
```

Reuse the Account approach: Server Action, cookie read, Axios instance, no new libraries.

### Expected behavior

- Calling `getDiplomas()` from a temporary test (or later from a page) returns real diploma rows from the Backend when logged in.  
- UI pages still use mock data until the **following** assignment wires them.

### Manual test cases

1. Log in.  
2. Temporarily call `getDiplomas({ page: 1, limit: 12 })` from a throwaway log in a Client Component **or** verify via a short Server Action test the developer adds only for learning, then remove.  
3. Confirm returned items have UUID `id` and `image` (not mock slug ids).  
4. Log out / remove cookie → expect Unauthorized / failed call.  
5. Confirm no Dashboard page behavior changed yet.

### Completion checklist

- [ ] API-aligned diploma list types exist  
- [ ] `getDiplomas` Server Action calls `GET /api/diplomas` with Bearer from cookie  
- [ ] Pagination query params typed (`page`, `limit`, optional `search` / sort if used)  
- [ ] Response unwrapping matches the real Backend envelope (verify against Swagger / live response)  
- [ ] No UI page wired yet  
- [ ] Auth and Proxy files untouched  
- [ ] No new packages  

---

## Summary for handoff

1. **Completion status:** Shell + rich Dashboard UI exist; **Account is API-backed**; diplomas/exams/questions/submissions/audit are **mock-driven**.  
2. **Main missing features:** Real diploma/exam/question/submission/audit API services and page wiring; no stats API to integrate.  
3. **Most important issues:** Mock data behind finished-looking UI; stub mutations; dual exam datasets; type/API field mismatches.  
4. **Next Micro Assignment:** Diplomas types + `getDiplomas()` service only.  
5. **Report path:** `docs/audits/dashboard-audit.md`
