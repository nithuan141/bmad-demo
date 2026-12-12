# Story 2.3: Security review of the auth and drive APIs

**Status:** Ready for development
**Epic:** 2 — Drive discovery
**Assign to:** Security reviewer agent
**Branch:** `story/2-3-security-review`

## Story

**As a** placement officer responsible for student data,
**I want** the login and drive APIs reviewed against the OWASP Top 10,
**so that** student personal data (CGPA, backlogs) is not exposed and the system can't be abused.

## Scope

- `src/lib/auth.ts` and the login flow
- `src/app/api/drives/**`
- `src/app/api/me/profile`
- `prisma/schema.prisma`, `.env.example`, `next.config.*`

## Acceptance criteria

1. A report is written to `docs/security/review-2-3.md` with one row per finding:

   | ID | OWASP category | File:line | Severity (Critical/High/Medium/Low) | What's wrong | How it could be exploited | Recommended fix |

2. The review explicitly checks and reports on each of these, even if nothing is found:
   - **A01 Broken access control:** does every route call `requireRole`? Can a STUDENT call `POST /api/drives`? Can a student read another student's profile by changing an id (IDOR)?
   - **A02 Cryptographic failures:** are passwords hashed with bcrypt or argon2? Are any secrets hard-coded or committed?
   - **A03 Injection:** is there any raw or string-built SQL? Is all input validated with Zod?
   - **A05 Security misconfiguration:** do API errors leak stack traces? Are security headers set?
   - **A07 Identification and authentication failures:** is login rate-limited? Are sessions cookie-secure (`httpOnly`, `secure`, `sameSite`)?
   - **Data exposure:** do any responses include `passwordHash` or another student's data?
3. Every **Critical** and **High** finding is fixed in this PR, with a test that proves the fix.
4. Medium and Low findings are listed as follow-up backlog items, not fixed here.
5. The report ends with a short summary: number of findings by severity, and what was fixed.

## Dev notes

- This is a review-first story: report first, then fix. Don't refactor unrelated code.
- Don't change the API contract in `architecture.md` without flagging it in the PR.
- Use only the seeded test accounts; never real student data.

## Definition of done

- [ ] Report committed
- [ ] Critical and High findings fixed, with tests
- [ ] `npm test` and `npm run lint` pass
- [ ] Human review approved by the tech lead
