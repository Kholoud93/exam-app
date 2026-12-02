# General Next.js + AI Project Rules

Portable rules for any Next.js App Router project. Copy this file into a new repo as:

- `docs/general-nextjs-cursor-rules.md`, and/or
- `.cursor/rules/nextjs-general.mdc` (add YAML frontmatter with `alwaysApply: true`)

Customize versions, feature names, and API docs per project. Do not invent stack details.

---

## 1. Stack and context

- Prefer Next.js App Router, React, TypeScript, and Tailwind unless the project already chose otherwise.
- Read `package.json` before using version-specific APIs.
- Do not upgrade frameworks or add packages without explicit approval.
- Put durable agent context in `.cursor/rules/` and/or `AGENTS.md` (structure, versions, naming, API contract).
- Better project context → less guessing from the agent.

---

## 2. Feature-Based folder structure

```text
public/assets/{icons,images,svgs}
src/
  assets/
  lib/third-party/
  features/<feature>/{components,api,hooks,types,utils,store,constants,context,schemas}
  shared/{components/{ui,layout,common},hooks,utils,types,constants,services}
  app/   # thin routes + layouts only
```

| Belongs to one feature | `src/features/<feature>/...` |
| Reused across features | `src/shared/...` |
| Routing / layouts / boundaries | `src/app/...` |
| Library setup | `src/lib/` |
| Static public assets | `public/assets/...` |

- Keep `app/` pages thin: compose feature/shared UI; no heavy business logic.
- Promote to `shared` only when reuse is real.
- Use the same subdirectory names inside every feature.
- Avoid a second parallel architecture (`modules/` + `features/` without migration).

---

## 3. Layout vs page

- Persistent chrome (Header, Footer, Sidebar, Nav) → `shared/components/layout/` + `layout.tsx`.
- Do not re-import the same header into every page when a layout already wraps those routes.
- Use route groups like `(auth)` and `(dashboard)` when sections need different shells without changing the URL.

---

## 4. TypeScript, React, Next.js

- TypeScript required for real projects; avoid `any`; prefer precise types or `unknown` + narrowing.
- Server Components by default; `"use client"` at the smallest boundary that needs it.
- Do not read `window` / `document` / `localStorage` during the shared initial render.
- Choose Server vs Client data fetching deliberately (security, SEO, interactivity).
- Use `next/link` for real navigation; use semantic HTML (`header`, `nav`, `main`, `footer`).
- Never invent API endpoints, fields, or validation rules — follow the real contract.

---

## 5. Working with AI

- Humans and the agent must follow the same standards.
- Do not accept generated code you cannot explain or review.
- Review order: **correctness → design/consistency → performance/data flow**.
- Prefer one team coding style; when style changes, update rules first, then code.

---

## 6. Git

- Do not commit experimental work straight to `main` in a shared repo.
- Use a task branch per change set.
- Keep secrets out of source and logs.

---

## 7. Before merge checklist

- [ ] File lives in `feature` / `shared` / `app` correctly
- [ ] Page is thin; logic is colocated with its feature
- [ ] Types are sound; no unjustified `any`
- [ ] loading / empty / error handled where needed
- [ ] No secrets leaked
- [ ] Matches real API + design
- [ ] Link/Button, Server/Client, and fetch location decisions reviewed

---

## 8. Optional Cursor frontmatter

If you copy this into `.cursor/rules/nextjs-general.mdc`:

```yaml
---
description: General Next.js App Router + Feature-Based + AI coding rules
alwaysApply: true
---
```

Then paste sections 1–7 as the rule body (keep the file focused; link out to longer docs if needed).
