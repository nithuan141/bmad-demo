# Story 2.1: Filter drives by company

**Status:** Ready for development
**Epic:** 2 — Drive discovery
**Assign to:** Developer agent
**Branch:** `story/2-1-company-filter`

## Story

**As a** final-year student,
**I want** to filter the drive list by company,
**so that** I can quickly find drives from companies I'm interested in.

## Acceptance criteria

1. **Given** I am logged in, **when** I call `GET /api/drives?companyId=<id>`, **then** I receive only drives for that company, still sorted by deadline ascending.
2. **Given** no `companyId` is passed, **when** I call `GET /api/drives`, **then** I receive all drives (existing behaviour is unchanged).
3. **Given** `companyId` is not a valid id format, **then** the API returns **400** with the standard error format and code `VALIDATION_ERROR`.
4. **Given** `companyId` is valid but matches no company, **then** the API returns **200** with an empty list (not 404).
5. `companyId` can be combined with the existing `status` filter.
6. **UI:** the drives page has a "Company" dropdown filled from `GET /api/companies`, with an "All companies" option. Changing it updates the list without a full page reload.
7. **UI:** the selected company is kept in the URL (`?companyId=...`), so the filtered view can be shared or bookmarked.
8. Works on a 375 px wide mobile screen.

## Tasks

- [ ] Add `companyId` to the Zod query schema for `GET /api/drives`
- [ ] Apply the filter in the Prisma query (`where: { companyId }`)
- [ ] Add `GET /api/companies` (id and name, sorted by name), available to STUDENT and TPO
- [ ] Add the Company dropdown to the drives page, synced with the URL query param
- [ ] Add unit and API tests for AC 1–5

## Dev notes

- Contract and error format: `architecture.md` §3
- Do not change the default sort order.
- Do not trust the client: role checks stay on the server via `requireRole`.
- Seed data already has 5 companies and 12 drives for manual testing.

## Definition of done

- [ ] All acceptance criteria met
- [ ] `npm test` and `npm run lint` pass
- [ ] PR opened with screenshots of the filter on desktop and mobile
- [ ] Human review approved
