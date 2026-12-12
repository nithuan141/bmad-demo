# PlaceTrack: BMAD + Multica demo pack

Demo material for the session "Your First Job in an AI-Native Industry".

## What's here

```
docs/
  product-brief.md     Phase 1: Analysis       (Analyst agent)
  prd.md               Phase 2: Planning       (PM agent)
  architecture.md      Phase 3: Solutioning    (Architect agent)
  epics.md             Phase 4: Stories        (Scrum Master agent)
  stories/
    2-1-filter-drives-by-company.md   → Developer agent
    2-2-drive-list-api-tests.md       → QA / Test agent
    2-3-security-review.md            → Security reviewer agent
```

## Demo flow (about 13 minutes)

1. **BMAD (5 min):** open the documents in order (brief → PRD → architecture → epics). Run one short agent step live, such as asking the PM agent to add a requirement, so students see it working.
2. **Multica (8 min):**
   - Create 3 issues by pasting the three story files into Multica.
   - Assign each one to a different agent, and start all three at the beginning of the talk.
   - Come back to review the output: approve 2.1, request changes on one item, and walk through a finding from the 2.3 security report.
   - Point out that the 2.2 filter tests fail until 2.1 is merged. That's test-first development in action.

## Before the session

- Epic 1 (stories 1.1–1.4) must already be built in the demo repo: login, roles, profile, basic drive list, and seed data.
- Copy `docs/` into the repo, or into BMAD's output folder if you're using the BMAD installer.
- Do a full dry run and **screen-record it** as a backup.

## Demo repo scaffold (Epic 1 only)

`backend/` and `frontend/` implement Epic 1 exactly — nothing from Epic 2 (company filter,
its tests, or the security review) is built here, since those are the live Multica stories.

Stack: Express + Prisma + SQLite on the backend (session cookies, bcrypt, Zod, rate-limited
login), React (Vite) on the frontend. This swaps the architecture doc's Next.js suggestion for
a plain client/server split, per the doc's own note that the stack can be adjusted — the
contracts in `docs/architecture.md` are unchanged.

### Run it

```powershell
cd backend
copy .env.example .env
npm install
npm run prisma:migrate   # creates SQLite db, applies schema, runs the seed
npm run dev              # http://localhost:4000
```

```powershell
cd frontend
npm install
npm run dev              # http://localhost:5173 (or next free port) — proxies /api to :4000
```

Seed accounts (from `backend/prisma/seed.js`): `student1@placetrack.test` /
`StudentPass123!` through `student20@...`, and `tpo@placetrack.test` / `TpoPass123!`.

### What's here

- `POST /api/auth/login`, `/logout`, `GET /api/auth/me` — session-cookie auth, bcrypt, rate-limited login
- `GET/PUT /api/me/profile` — STUDENT only, own profile only
- `GET /api/drives` — STUDENT + TPO, sorted by deadline ascending, **no filters** (company
  filter + `GET /api/companies` are story 2.1 — build those live)
- Seed data: 1 TPO, 20 students, 5 companies, 12 drives
- React pages: Login, Profile, Drives list, with role-based route guards

### What's deliberately not here

Company filter UI/API (2.1), its tests (2.2), the security review (2.3), eligibility,
applications, and the TPO dashboard — all left for the live BMAD/Multica portion.
