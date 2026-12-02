# Next.js + AI Code Management Workshop Rules

Source: `recording.pdf` + the Feature-Based Architecture FigJam board.

Use this file as the full reference. Cursor rules under `.cursor/rules/` extract the executable parts for Exam App.

---

## 1. Working with AI

- Do not treat “I write code with AI” as a skill by itself. The skill is understanding, reviewing, and producing code in one consistent way.
- Whether you type the code or the agent writes it, the result must follow the same project standards.
- AI speeds up delivery. You own correctness, design, performance, and maintainability.
- Do not accept code you do not understand. In work, interviews, and future projects, the difference is comprehension and review — not who typed the line.
- Do not use AI as blind copy-paste. Review decisions: Link vs button? Client vs Server Component? Fetch on the server or the client?

### Code review axes (Correctness → Design)

1. **Correctness**: Does the feature do what it should? (e.g. the logo navigates home, not to a 404)
2. **Design / code quality**: Is the approach clean, consistent, and easy to read?
3. **Performance & data flow**: Where is data fetched? Is that choice right for the page?
4. **Consistency**: Same naming, folders, and patterns across the whole project

---

## 2. Creating a Next.js project

When starting a new project:

- Use TypeScript (required for real projects; JavaScript is for learning only)
- Use Tailwind CSS
- Use the App Router
- Enable the `src/` directory
- Choose a Feature-Based folder structure from the start
- Keep ESLint enabled
- React Compiler may be tried carefully (compatibility issues can appear; skip it if it adds noise without clear benefit)
- Do not add extra options you do not need

### Why versions and context matter

- Without context, an agent may write Next 14 APIs for a Next 16 project.
- It must know: framework, exact version, libraries, and folder conventions.
- Rules files / `AGENTS.md` / project docs are the source of that context.

---

## 3. Agent instructions and rules

- An agent instructions file (such as `AGENTS.md` or `.cursor/rules`) is consulted on nearly every interaction.
- Next.js may ship built-in rules that help the agent follow official docs (SSR, App Router, and so on).
- Add project-specific rules on top: structure, naming, API contract, form patterns.
- Better context means less guessing and better generated code.
- Update the rules when the structure, stack, or team conventions change.

---

## 4. Git and team workflow

- Do not work directly on `main` when the team treats it as the stable baseline.
- Create a branch per task (for example `task-1` or a clear task name).
- The branch exists so your changes do not break other people’s work on `main`.
- Understand the difference between the `main` copy and your branch copy before merging.

---

## 5. Feature-Based Architecture (required structure)

```text
ROOT
├── public/
│   └── assets/
│       ├── icons/
│       ├── images/
│       │   └── logos/
│       └── svgs/
└── src/
    ├── assets/                 # fonts, global styles tied to code
    ├── lib/                    # external library setup
    │   └── third-party/        # e.g. framer-motion wrappers
    ├── features/
    │   └── <feature-name>/
    │       ├── components/
    │       ├── api/            # feature-specific API calls
    │       ├── hooks/
    │       ├── types/
    │       ├── utils/
    │       ├── store/          # only when needed
    │       ├── constants/
    │       ├── context/        # only when needed
    │       └── schemas/        # Zod and similar (Exam App extension)
    ├── shared/
    │   ├── components/
    │   │   ├── ui/             # Button, Input, primitives
    │   │   ├── layout/         # Header, Footer, Sidebar
    │   │   └── common/         # shared non-primitive components
    │   ├── hooks/
    │   ├── utils/
    │   ├── types/
    │   ├── constants/
    │   └── services/           # shared clients such as Axios
    └── app/                    # App Router only: thin pages + layouts
        ├── (auth)/
        ├── (dashboard)/
        ├── layout.tsx
        ├── page.tsx
        ├── loading.tsx
        ├── error.tsx
        └── not-found.tsx
```

### Where each file belongs

| Question | Location |
|----------|----------|
| Is it specific to one feature? | `features/<feature>/...` |
| Is it reused across features/pages? | `shared/...` |
| Is it a route, layout, loading, or error boundary? | `src/app/...` |
| Is it external library configuration? | `src/lib/` or `src/lib/third-party/` |
| Is it a static asset served as-is? | `public/assets/...` |

### Structure rules

- Keep `app/` pages thin: compose and import; no heavy business logic.
- Move a component to `shared` only when reuse is real (or the responsibility is clearly shared, such as Header).
- Do not keep one flat giant `components` folder for everything.
- Inside every feature, use the same subdirectory names for consistency.
- Do not add abstractions, stores, or contexts unless there is a real need.
- Exam App keeps `schemas/` inside each feature because Zod + React Hook Form are part of the current stack.

---

## 6. Layout vs page

- Anything stable across multiple sibling pages belongs in `layout.tsx` (Header, Footer, Sidebar, Nav).
- Do not re-import the Header in every `page.tsx` when the layout already covers those pages.
- Layout purpose: shared chrome around `children` without duplication.
- Pages such as Home / Products / Categories share a layout; do not copy the same chrome into each page.

---

## 7. Semantic HTML and accessibility

- Use correct semantic elements: `header`, `nav`, `main`, `footer`, `section` as appropriate.
- Do not replace a semantic element with a `div` without a reason.
- Real navigation between pages should use `next/link` (or clear link behavior), not a button pretending to be a link without cause.
- Keep a logical heading order and clear labels on controls.

---

## 8. TypeScript, React, and Next.js

- TypeScript is required for serious projects.
- Avoid `any`; prefer a precise type or `unknown` with safe narrowing.
- Server Components by default; keep `"use client"` as small as possible.
- Do not read `localStorage` / `window` during the shared server/client initial render.
- Choose data-fetching location deliberately (Server vs Client) based on interaction, security, and SEO.
- Do not invent API endpoints or fields; follow the real documentation.

---

## 9. Consistency between humans and AI

- Workshop goal: one shared way of writing code inside the team.
- Written rules are the project “system” that both people and the agent follow.
- If an agreed style changes, update the rules first, then the code.
- Review agent output the same way you review a teammate: correctness, then design, then performance.

---

## 10. What to avoid

- Working directly on `main` in a team setting without agreement
- Copying AI code without understanding it
- Dumping every component into one flat folder
- Repeating Header/Nav in every page instead of using layout
- Using JavaScript instead of TypeScript in a real project without a strong reason
- Creating a parallel structure (`modules/` plus `features/`) without a clear migration
- Adding libraries without approval and a real need

---

## 11. Quick checklist before merging a task

- [ ] File is in the right place (`feature` vs `shared` vs `app`)
- [ ] Page is thin; logic lives in the correct feature
- [ ] Types are clear; no unjustified `any`
- [ ] loading / empty / error states exist where needed
- [ ] No secrets in code or logs
- [ ] Behavior matches the real API and the design
- [ ] Decisions reviewed (Link/Button, Server/Client, where to fetch)

---

## 12. How this file relates to other rules

| File | Role |
|------|------|
| `docs/recording-workshop-complete-rules.md` | Full workshop reference |
| `docs/general-nextjs-cursor-rules.md` | Portable rules for any Next.js project |
| `.cursor/rules/feature-based-architecture.mdc` | Exam App structure rules |
| Other `.cursor/rules/*` | Product, forms, review, and TypeScript rules |
