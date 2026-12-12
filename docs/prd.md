# PRD: PlaceTrack — Campus Placement Tracker

> BMAD Phase 2 (Planning) · Produced with the PM agent · Input: `product-brief.md` · Status: Approved

## 1. Goals

1. Students never miss a drive they are eligible for.
2. The TPO never receives an ineligible application.
3. Placement status is visible in real time to students and the TPO.

## 2. User roles

- **STUDENT:** views drives, applies, tracks own applications, edits own profile
- **TPO:** manages drives, views all applications, updates round results, exports reports

## 3. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR1 | Users log in with email and password. Each user has exactly one role: STUDENT or TPO. | Must |
| FR2 | A student maintains a profile: branch, CGPA (0–10, 2 decimals), active backlogs, graduation year. | Must |
| FR3 | The TPO creates, edits and closes drives: company, job role, CTC (LPA), minimum CGPA, eligible branches, max backlogs, application deadline, list of rounds. | Must |
| FR4 | Any logged-in user sees the list of drives, sorted by deadline (soonest first). | Must |
| FR5 | The drive list can be filtered by **company**, by **status** (OPEN / CLOSED), and, for students, by **"eligible for me"**. Filters can be combined. | Must |
| FR6 | A student applies to an open drive with one click. The system blocks the application if the student is ineligible or the deadline has passed, and shows the reason. | Must |
| FR7 | A student sees all their applications and the current round and result of each. | Must |
| FR8 | The TPO updates an application's round and result (IN_PROGRESS / SELECTED / REJECTED). | Must |
| FR9 | The TPO dashboard shows: open drives, total applications, students placed, students not yet placed. | Should |
| FR10 | The TPO exports applications for a drive as CSV. | Should |

## 4. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR1 **Security** | Follow the OWASP Top 10. Hash passwords (bcrypt or argon2). Enforce role checks on **every** API route on the server, never only in the UI. Validate all input. Rate-limit login. |
| NFR2 **Privacy** | A student's CGPA and backlogs are visible only to that student and to the TPO. A student must never be able to read another student's profile or applications. |
| NFR3 **Performance** | The drive list API responds in under 500 ms with 1,000 drives and 2,000 students. |
| NFR4 **Quality** | At least 80% test coverage on API routes. Every story ships with tests. |
| NFR5 **Usability** | Works on a phone browser (most students check on mobile). |
| NFR6 **Auditability** | Every change to an application's status records who changed it and when. |

## 5. Epics

1. **Foundation and authentication:** project setup, login, roles, student profile, basic drive list
2. **Drive discovery:** filters, eligibility, drive details, security hardening
3. **Applications:** apply, track, update status
4. **TPO dashboard and reporting:** stats, CSV export

Detailed stories are in `epics.md`.

## 6. Out of scope

Recruiter portal, resume builder, notifications, interview scheduling, mobile app.

## 7. Next step

Hand off to the Architect agent to produce the architecture document.
