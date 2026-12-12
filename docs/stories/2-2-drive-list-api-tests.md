# Story 2.2: Test suite for the drive list API

**Status:** Ready for development
**Epic:** 2 — Drive discovery
**Assign to:** QA / Test agent
**Branch:** `story/2-2-drive-api-tests`

## Story

**As a** development team,
**I want** an automated test suite for `GET /api/drives`, including the company filter contract,
**so that** we can change the drive list with confidence and catch regressions before they reach students.

## Acceptance criteria

1. Tests live in `tests/api/drives.test.ts` and run with `npm test`.
2. The tests use an isolated test database that is seeded before and reset after each run. They never touch development data.
3. **Authentication and roles**
   - No session gives **401**
   - A STUDENT session gives **200**
   - A TPO session gives **200**
4. **Default behaviour**
   - Returns all drives
   - Sorted by `deadline` ascending
5. **Status filter:** `?status=OPEN` returns only open drives.
6. **Company filter (contract from `architecture.md` §3, test-first)**
   - `?companyId=<valid>` returns only that company's drives, sorted by deadline
   - An unknown but valid `companyId` returns 200 with an empty list
   - A malformed `companyId` returns 400 with `VALIDATION_ERROR`
   - `companyId` combined with `status` applies both filters
7. **Data leakage:** the response never includes `passwordHash` or any student profile data.
8. Each test has a clear name that says what it checks.
9. Line coverage for `src/app/api/drives/route.ts` is at least 80% once story 2.1 is merged.

## Tasks

- [ ] Set up the test database helper (`tests/helpers/db.ts`)
- [ ] Add a session helper to call routes as STUDENT, TPO or anonymous
- [ ] Write the tests for AC 3–7
- [ ] Add a `test:coverage` script

## Dev notes

- This story is **test-first**. The filter tests (AC 6) are expected to **fail** until story 2.1 is merged. Mark them clearly with a comment that references Story 2.1. Do **not** implement the filter in this story.
- Write tests only against the API contract, never against implementation details.

## Definition of done

- [ ] All tests for already-built behaviour pass
- [ ] Filter tests fail only for the reason "not implemented yet" and pass once 2.1 is merged
- [ ] PR opened with the test output attached
- [ ] Human review approved
