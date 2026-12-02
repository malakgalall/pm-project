# SportSphere — Bug Reports and Defect Log

| Field | Value |
|---|---|
| Deliverable | DEPI Guidelines §9 Testing & Quality Assurance: Bug Reports |
| Version / date | v1.0, 2 December 2026 |
| Owner | QA / Testing Lead (log); Project Manager (review) |
| Linked plan | [`Test_Plan_and_Test_Cases.md`](./Test_Plan_and_Test_Cases.md) |

## How this log works

- **Severity:** *Critical*: blocks a role's main journey or exposes personal/under-18 data. *High*: an acceptance criterion or a submission requirement fails. *Medium*: works, but wrong, inconsistent or confusing. *Low*: cosmetic.
- **Status:** Open → In progress → Fixed → Closed (retested by QA) · Reopened · *Accepted limitation* (supervisor agreed not to fix in this release).
- **Source:** where the defect was found. The entries below come from a **documentation and prototype review on 2 Dec 2026**: the Prototype Documentation's *Known limitations* section and a cross-check of the project documents against each other. Defects found while running the test cases are added below them as BUG-13 onwards.

## Summary

| ID | Title | Area | Severity | Status | Owner |
|---|---|---|---|---|---|
| BUG-01 | Only the position filter changes search results | Prototype · Discover athletes | High | Open, pending decision | Frontend Dev |
| BUG-02 | Shortlists, applications and messages reset on reload | Prototype · all screens | Medium | Accepted limitation (CR-01) | — |
| BUG-03 | Video upload and player are simulated | Prototype · Build profile / Profile | Medium | Accepted limitation (CR-01) | — |
| BUG-04 | Sign up and Log in do not create or check real accounts | Prototype · Screens 2–3 | Medium | Accepted limitation (CR-01) | — |
| BUG-05 | Screenshot placeholders never replaced in the Prototype Documentation | Documentation | High | Open | UI/UX Designer |
| BUG-06 | Test IDs T-09 and T-10 mean different things in two documents | Documentation | Medium | Fixed in Test Plan v1.0; PMP update open | PM |
| BUG-07 | Three different requirement-ID schemes across the documents | Documentation | Medium | Open | Business Analyst |
| BUG-08 | User roles in the design do not match the prototype | Documentation / scope | Medium | Open | PM, Business Analyst |
| BUG-09 | Plan schedule ends after the DEPI deadline; deliverable numbers clash | Project management | High | Change request CR-05 raised; awaiting supervisor | PM |
| BUG-10 | Supervisor shown as "To be confirmed" in the SAD | Documentation | Low | Open | PM |
| BUG-11 | README banner alt text is a WhatsApp file name; stray `</div>` | Repository | Low | Fixed (README updated 2 Dec); retest on GitHub | PM |
| BUG-12 | Prototype link may still be private | Delivery | Critical until verified | Open, verify | PM |

---

## Detailed reports

### BUG-01 · Only the position filter changes search results
- **Area:** Screen 6 Discover athletes · **Requirement:** REQ-05 · **Test case:** TC-04-05
- **Steps:** Log in as Karim Adel (Scout) → Discover athletes → change *Sport*, *Age from–to*, *Region*, *Level*, *Has match videos* or *Verified only*.
- **Expected:** The result list and count change to match each filter (US-12).
- **Actual:** Only the position chips change the results. The other filters are shown but not applied (stated in Prototype Documentation, *Known limitations*).
- **Impact:** US-12 is only partly met. A usability participant who uses the age filter will think search is broken.
- **Severity:** High · **Status:** Open, pending decision
- **Proposed resolution:** Either (a) make the age and level filters work on the sample data, which is small client-side work, or (b) ask the supervisor to accept it as a limitation and add a visible "demo: only position filter is live" note on the screen.

### BUG-02 · Shortlists, applications and messages reset on reload
- **Area:** Screens 5–12 · **Test cases:** TC-04-07, TC-05-03, TC-09-03
- **Steps:** Shortlist an athlete (or apply, or send a message) → reload the page.
- **Expected (future build):** The action is saved.
- **Actual:** Nothing is saved. Reloading resets the screen because the prototype has no backend.
- **Severity:** Medium · **Status:** Accepted limitation under CR-01 (prototype instead of source code)
- **Note for testers:** Run each test without reloading between steps.

### BUG-03 · Video upload and player are simulated
- **Area:** Screens 4–5 · **Requirement:** REQ-04 · **Test cases:** TC-02-04, TC-03-02
- **Actual:** No real file is uploaded or played. The player UI (play/pause, progress, close) is a simulation.
- **Severity:** Medium · **Status:** Accepted limitation (CR-01). PMP test T-06 (playback < 5 s) cannot be measured.

### BUG-04 · Sign up and Log in do not create or check real accounts
- **Area:** Screens 2–3 · **Requirement:** REQ-01, NFR-02 · **Test cases:** TC-01-07, TC-01-09
- **Actual:** No account is created. The 15-minute lockout after 5 failed attempts is shown only as text, and password reset is not functional.
- **Severity:** Medium · **Status:** Accepted limitation (CR-01). Must be implemented and tested in a future build (SAD TC-01 to TC-03).

### BUG-05 · Screenshot placeholders never replaced in the Prototype Documentation
- **Area:** *SportSphere – Prototype Documentation.pdf*, all 12 screen sections
- **Steps:** Open the PDF and read any screen section.
- **Expected:** Each screen section shows the screenshot of that screen.
- **Actual:** Every section contains the placeholder text *"Screenshot: insert prototype/screens/0X_Name.png here."* (12 occurrences, pages 3–20).
- **Impact:** Looks unfinished to the assessor at final submission.
- **Severity:** High (submission quality) · **Status:** Open
- **Fix:** Capture the 12 screenshots, insert them, delete the placeholder lines and re-export the PDF.

### BUG-06 · Test IDs T-09 and T-10 mean different things in two documents
- **Area:** Prototype Documentation (Traceability) vs Project Management Plan §10.4
- **Actual:** In the Prototype Documentation, T-09 = messaging, T-10 = admin verification and T-11 = profile visibility. In the PMP, T-09 = responsive/browser check and T-10 = security/privacy/backup review. The Prototype Documentation says T-09 to T-11 "must also be added to Section 10 of the project management plan", but this was not done.
- **Severity:** Medium · **Status:** The Test Plan v1.0 uses the Prototype Documentation's IDs and moves the responsive checks to T-12. **Still open:** update PMP §10.4 to match.

### BUG-07 · Three different requirement-ID schemes across the documents
- **Area:** SAD (FR-01 to FR-18, NFR-01 to NFR-15), PMP (FR-01 to FR-19, NFR-01 to NFR-13), Prototype Documentation (REQ-01 to REQ-10, NFR-01 to NFR-05)
- **Example:** NFR-03 is *Quality, 95% pass rate* in the SAD, *video playback < 5 s* in the PMP, and *guardian approval for under-18s* in the Prototype Documentation.
- **Impact:** An assessor cannot trace a requirement from design to test.
- **Severity:** Medium · **Status:** Open
- **Fix:** Add a one-page mapping table (REQ ↔ SAD FR ↔ PMP FR) to the Technical Documentation or the SAD appendix. The Technical Documentation §3 includes a starting mapping.

### BUG-08 · User roles in the design do not match the prototype
- **Area:** SAD §3.3 vs Prototype
- **Actual:** The SAD defines five roles (Athlete, Club, Coach/Staff, Health & Performance Professional, Admin). The prototype has Athlete, Coach, Club, Scout, Sponsor and Admin, and has no Health & Performance Professional screens. Change request CR-03 (is Sponsor a role?) is still marked *Pending* in the PMP.
- **Severity:** Medium · **Status:** Open
- **Fix:** Record the supervisor's decision on CR-03 and add a change-log line explaining the final role set.

### BUG-09 · Plan schedule ends after the DEPI deadline; deliverable numbers clash
- **Area:** PMP schedule and deliverables vs DEPI guidelines
- **Actual:** The PMP plans formal testing in W9–W10 (M4 = 27 Dec 2026) and final delivery on 10 Jan 2027. The DEPI deadline for *Final Presentation & Testing & Reports* is **4 Dec 2026**. Separately, the Prototype Documentation calls itself deliverable **D5** and the SAD **D4**, while the PMP defines D4 = Functional MVP and D5 = Testing and evaluation report.
- **Severity:** High · **Status:** Open
- **Fix:** CR-05 and a single deliverable list were added in [`../decisions/Change_Requests.md`](../decisions/Change_Requests.md). This closes when the supervisor approves.

### BUG-10 · Supervisor shown as "To be confirmed" in the SAD
- **Area:** SAD cover page and Document Control
- **Actual:** The supervisor is "To be confirmed", while the PMP names Eng./Dr. Yasmain ElSharakwy.
- **Severity:** Low · **Status:** Open · **Fix:** Update the SAD cover and re-export.

### BUG-11 · README banner alt text is a WhatsApp file name; stray `</div>`
- **Area:** `README.md` line 1 and the end of the header block
- **Actual:** The banner's `alt` text is *"WhatsApp Image 2026-11-27 at 11 00 41 PM"*, which is meaningless to screen readers. A closing `</div>` has no matching opening tag.
- **Severity:** Low · **Status:** Fixed in the updated README (2 Dec 2026); QA to retest on GitHub
- **Fix applied:** Changed the alt text to `alt="SportSphere banner"` and added the missing `<div align="center">` before the title.

### BUG-12 · Prototype link may still be private
- **Area:** Delivery
- **Actual:** The Prototype Documentation warns that the prototype is private to its owner until shared.
- **Steps to verify:** Open <https://sportsphere-liard.vercel.app/> in a private/incognito window, not signed in.
- **Severity:** Critical until verified, because assessors cannot see the project if it is private · **Status:** Open, verify before submission

---

## Template for new defects (BUG-13 onward)

```
### BUG-XX · <short title>
- **Area:** Screen # / document · **Requirement:** REQ-xx · **Test case:** TC-xx-xx
- **Found by / date / browser:** 
- **Steps:** 1. … 2. … 3. …
- **Expected:** 
- **Actual:** 
- **Evidence:** docs/testing/evidence/<file>.png
- **Severity:** Critical / High / Medium / Low · **Status:** Open
- **Fix / resolution:** 
- **Retested by / date:** 
```
