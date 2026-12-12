# Epics and Stories: PlaceTrack

> BMAD Phase 4 (Implementation planning) · Produced with the Scrum Master agent · Inputs: `prd.md`, `architecture.md`

Legend: ✅ Done · 🎯 Live demo story (assign in Multica) · ⬜ Backlog

## Epic 1: Foundation and authentication

| ID | Story | Status |
|---|---|---|
| 1.1 | Project setup: Next.js, Prisma, SQLite, Vitest, seed data | ✅ |
| 1.2 | Login with email and password; STUDENT and TPO roles | ✅ |
| 1.3 | Student profile (branch, CGPA, backlogs, grad year) | ✅ |
| 1.4 | Basic drive list: `GET /api/drives` sorted by deadline, plus the list page | ✅ |

## Epic 2: Drive discovery

| ID | Story | Status | Agent |
|---|---|---|---|
| 2.1 | Filter drives by company | 🎯 | Developer agent |
| 2.2 | Test suite for the drive list API, including the filter contract | 🎯 | QA / Test agent |
| 2.3 | Security review of the auth and drive APIs (OWASP Top 10) | 🎯 | Security reviewer agent |
| 2.4 | "Eligible for me" filter for students | ⬜ | |
| 2.5 | Drive details page with rounds and eligibility | ⬜ | |

> Stories 2.1, 2.2 and 2.3 touch different files, so they can run **in parallel**. Story 2.2 is written test-first against the API contract in `architecture.md`, so its filter tests are expected to fail until 2.1 is merged. That's a teaching moment for the demo.

## Epic 3: Applications

| ID | Story | Status |
|---|---|---|
| 3.1 | Student applies with a server-side eligibility and deadline check | ⬜ |
| 3.2 | Student sees "My applications" with the current round | ⬜ |
| 3.3 | TPO updates round and result, with an audit trail | ⬜ |

## Epic 4: TPO dashboard and reporting

| ID | Story | Status |
|---|---|---|
| 4.1 | Dashboard stats (open drives, applications, placed, not placed) | ⬜ |
| 4.2 | CSV export of applications per drive | ⬜ |

Full story files for the demo are in `stories/`.
