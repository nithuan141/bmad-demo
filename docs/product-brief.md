# Product Brief: PlaceTrack — Campus Placement Tracker

> BMAD Phase 1 (Analysis) · Produced with the Analyst agent · Status: Approved

## 1. Problem

Campus placement cells run recruitment drives through spreadsheets, notice boards and WhatsApp groups. As a result:

- Students miss application deadlines because announcements get buried in chat.
- Students apply to drives they are not eligible for (CGPA, branch, backlogs), wasting the placement officer's time.
- Nobody has a single view of which companies are visiting, who applied, and where each student stands in the selection rounds.
- The placement officer (TPO) spends hours every week compiling status reports by hand.

## 2. Target users

| User | Need |
|---|---|
| **Student** (final year) | See the drives I am eligible for, apply before the deadline, track my status round by round |
| **Placement Officer (TPO)** | Publish drives quickly, see who applied, update round results, report placement stats to management |
| Recruiter *(future)* | Out of scope for MVP |

## 3. Vision

One place where every placement drive, eligibility rule and application status lives — so no student misses an opportunity they qualified for.

## 4. Success metrics (first placement season)

- 90% of final-year students log in at least once a week during placement season
- Every drive published within 24 hours of the company confirming
- Zero ineligible applications reach the TPO (blocked by the system)
- Weekly status report generated in under 1 minute (vs. ~3 hours manually)

## 5. MVP scope

**In scope**
- Login with roles (Student, TPO)
- Student profile: branch, CGPA, active backlogs, graduation year
- TPO creates and edits drives: company, role, CTC, eligibility, deadline, rounds
- Drive list with filters (company, eligibility, status)
- One-click apply with automatic eligibility check
- Round-by-round application status
- TPO dashboard with basic stats and CSV export

**Out of scope (later)**
- Recruiter portal
- Resume builder
- WhatsApp / SMS notifications
- Interview scheduling

## 6. Constraints and risks

- Built by a small team within one semester, on free hosting tiers
- **Student data is personal data:** CGPA and backlog details must be visible only to the student and the TPO
- Login and drive APIs are internet-facing, so security has to be built in from day one, not added later
- Adoption depends on the TPO publishing every drive here first. The WhatsApp group should only link to PlaceTrack.

## 7. Next step

Hand off to the PM agent to produce the PRD.
