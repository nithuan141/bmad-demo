# Architecture: PlaceTrack

> BMAD Phase 3 (Solutioning) · Produced with the Architect agent · Input: `prd.md` · Status: Approved

## 1. Tech stack

| Layer | Choice | Why |
|---|---|---|
| App | Next.js (App Router) + TypeScript | One codebase for UI and API; easy free hosting |
| Database | SQLite in development, PostgreSQL in production, via Prisma ORM | Zero setup locally. Prisma prevents raw SQL injection. |
| Auth | Auth.js (credentials provider) with bcrypt password hashing | Standard, well-reviewed session handling |
| Validation | Zod schemas on every API input | One place to define and check the shape of input |
| UI | Tailwind CSS | Fast, mobile-first styling |
| Tests | Vitest for unit and API route tests | Fast and TypeScript-native |

> Adjust the stack to match the demo repo. The stories reference behaviour and contracts, not framework internals.

## 2. Data model

```
User            id, email (unique), passwordHash, role (STUDENT | TPO), createdAt
StudentProfile  userId (FK, unique), branch, cgpa (Decimal 4,2), activeBacklogs (Int), gradYear (Int)
Company         id, name (unique), website
Drive           id, companyId (FK), jobRole, ctcLpa (Decimal), minCgpa (Decimal),
                eligibleBranches (String[] / JSON), maxBacklogs (Int),
                deadline (DateTime), status (OPEN | CLOSED), rounds (JSON), createdAt
Application     id, driveId (FK), studentId (FK), currentRound (Int), result (IN_PROGRESS | SELECTED | REJECTED),
                updatedById (FK User), updatedAt
                UNIQUE(driveId, studentId)
```

## 3. API contract

All routes require a logged-in session. **Every** route checks the role on the server.

| Method | Route | Role | Notes |
|---|---|---|---|
| GET | `/api/drives` | STUDENT, TPO | Query params: `companyId`, `status`, `eligible=true` (STUDENT only). Sorted by `deadline` ascending. |
| GET | `/api/drives/:id` | STUDENT, TPO | |
| POST | `/api/drives` | TPO | Body validated with `DriveCreateSchema` |
| PATCH | `/api/drives/:id` | TPO | |
| GET | `/api/companies` | STUDENT, TPO | Used to fill the company filter dropdown |
| POST | `/api/drives/:id/apply` | STUDENT | Server-side eligibility and deadline check |
| GET | `/api/applications/me` | STUDENT | Only the caller's own applications |
| GET | `/api/drives/:id/applications` | TPO | |
| PATCH | `/api/applications/:id` | TPO | Records `updatedById` |
| GET | `/api/me/profile` · PUT | STUDENT | Own profile only |

### Error format

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "companyId must be a valid id" } }
```

Status codes: 400 for invalid input, 401 when not logged in, 403 for the wrong role or someone else's resource, 404 when not found, 409 for a duplicate application, 422 when ineligible or past the deadline.

## 4. Folder structure

```
src/
  app/
    (student)/drives/page.tsx
    (tpo)/dashboard/page.tsx
    api/
      drives/route.ts
      drives/[id]/route.ts
      drives/[id]/apply/route.ts
      applications/...
  lib/
    auth.ts            # session + requireRole(...)
    db.ts              # Prisma client
    eligibility.ts     # isEligible(profile, drive) — pure function
    validation/        # Zod schemas
  components/
tests/
  api/                 # route tests
  unit/                # pure function tests
prisma/
  schema.prisma
  seed.ts              # 5 companies, 12 drives, 20 students, 1 TPO
```

## 5. Security design

- `requireRole(session, ["TPO"])` helper is called at the top of every handler.
- **Ownership checks (to prevent IDOR):** student routes always filter by `session.user.id` and never trust an id from the request.
- All query params and bodies are parsed with Zod; unknown fields are rejected.
- Prisma only: no string-built SQL.
- Login is rate-limited (5 attempts / 15 min per IP + email).
- No stack traces in API responses in production.
- Secrets live in `.env` only, which is never committed.

## 6. Coding standards

- One story = one branch = one PR, named `story/<id>-<slug>`.
- Every PR includes tests and passes `npm test` and `npm run lint`.
- Keep business rules (eligibility) as pure functions in `src/lib` so they are easy to test.
- Use Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`).

## 7. Next step

The Scrum Master agent breaks the epics into stories (`epics.md` and `stories/`).
