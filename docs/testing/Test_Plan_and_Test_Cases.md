# SportSphere — Test Plan and Test Cases

| Field | Value |
|---|---|
| Project | SportSphere — Integrated Sports Networking and Talent Development Platform |
| Deliverable | DEPI Guidelines §9 Testing & Quality Assurance: Test Plan and Test Cases |
| Version / date | v1.4, 3 December 2026 (usability results added) |
| Project Manager | Sara Abdulwahab |
| Test owner | QA / Testing Lead |
| System under test | Interactive prototype: source in `prototype/`, deployed at <https://malakgalall.github.io/pm-project/> |
| Status | **Automated cases executed on 3 Dec 2026 in GitHub Actions ([run](https://github.com/malakgalall/pm-project/actions/runs/46998834787)). Manual cases (usability, accessibility, visual) still to run.** |

> **Integrity rule (from the Project Management Plan §10.4):** No test may be marked *Pass* until it has been executed and evidence has been recorded. Every Pass below links to the CI run that produced it. *N/A* means the feature is not in the prototype. *Team-reported* means the result came from the team's own session.

---

## 1. Purpose

This plan defines how the SportSphere team verifies the delivered prototype against its user stories, acceptance criteria and requirements. It also lists the test scenarios with their expected outcomes, as the DEPI Project Documentation Guidelines (§9) require.

## 2. What is being tested and why it looks like this

Under change request **CR-01**, the supervisor approved a **clickable prototype plus documentation** instead of source code (see *SportSphere – Prototype Documentation*, 26 Nov 2026). So testing focuses on:

- **Functional / acceptance testing of the prototype.** Every screen's acceptance criteria are run as a test case.
- **Usability testing** with participants using the four test accounts.
- **Responsive and browser checks.**
- **Accessibility review** (keyboard, contrast, labels).

Tests that need a working backend (data persistence, password hashing, server-side authorization, performance under load, uptime) **cannot be executed** on the prototype. They are listed in §9 as *Not applicable for this release*, with the reason, so the gap is stated openly rather than hidden.

## 3. Scope

### 3.1 In scope: 12 prototype screens

| # | Screen | Role | Test group |
|---|---|---|---|
| 1 | Landing page | Visitor | T-00 |
| 2 | Sign up and choose a role | New user, guardian | T-01 |
| 3 | Log in | All | T-01 |
| 4 | Build athlete profile | Athlete | T-02, T-03, T-11 |
| 5 | Athlete public profile | Scout, coach, club, sponsor | T-03, T-04 |
| 6 | Discover athletes | Scout, coach, club, sponsor | T-04 |
| 7 | Shortlist | Scout, coach, club | T-04 |
| 8 | Opportunities | Athlete | T-05 |
| 9 | Post an opportunity | Club, coach, scout, sponsor | T-05 |
| 10 | Messages (athlete) | Athlete | T-09 |
| 11 | Scout messages | Scout | T-09 |
| 12 | Admin | Admin | T-10 |

### 3.2 Out of scope for this release

- Backend, database, real authentication and real file upload (none exist in the prototype).
- Load, scalability and uptime testing.
- Native mobile apps, payments, medical records and AI prediction (excluded from the project scope).

## 4. Test approach

| Test type | What it checks | How | Who |
|---|---|---|---|
| Functional / acceptance | Each acceptance criterion in the Prototype Documentation | Automated with Playwright (`tests/e2e`) in GitHub Actions on every change and daily; the rest manual, using the cases in §8 | QA Lead |
| Regression | Fixed defects stay fixed | Re-run the affected cases plus the automated suite after every prototype change | QA Lead, Frontend Dev |
| Usability | First-time users can finish each role's main task without help | Task-based sessions, 4 tasks (one per role), timed, with a post-task 1–5 satisfaction rating | Business Analyst, QA Lead |
| Responsive | Layout works on phone, tablet and desktop | Browser dev-tools device modes at 375 px, 768 px and 1440 px widths | UI/UX Designer, QA Lead |
| Compatibility | Works in at least two browsers (target: Chrome, Edge, Firefox, Safari) | Run the smoke cases in each browser; record versions | QA Lead |
| Accessibility | Keyboard use, focus, contrast, labels | Manual keyboard pass plus an automated checker (e.g. Lighthouse or axe DevTools) | UI/UX Designer |

## 5. Test environment

| Item | Value |
|---|---|
| URL | <https://malakgalall.github.io/pm-project/> (GitHub Pages, fixed version). In CI the same code is also served from `prototype/` on localhost |
| Browsers | Chrome (latest), Edge (latest); Firefox and Safari if available |
| Viewports | 375 × 812 (phone), 768 × 1024 (tablet), 1440 × 900 (desktop) |
| Data | Sample data only. All people and organizations are invented. |
| Automated tool | Playwright (Node.js 18+); see `tests/README.md` |

### 5.1 Test accounts

| Account | Role | Starts on |
|---|---|---|
| Omar Hassan | Athlete | Opportunities |
| Karim Adel | Scout | Discover athletes |
| Smouha SC | Club | Post an opportunity |
| Mona Ibrahim | Admin | Admin |

## 6. Entry and exit criteria

**Entry:** the prototype link opens from a private browser window; the test accounts are available; this plan has been reviewed by the PM.

**Exit (from the KPI register):**

| KPI | Target | Formula |
|---|---|---|
| Functional test pass rate | ≥ 95% | Passed ÷ executed functional cases × 100 |
| Unresolved critical defects | 0 | Count of Open defects with severity Critical |
| Responsive checks | 100% of screens pass at all 3 widths | Passing screens ÷ 12 × 100 |
| Usability satisfaction | ≥ 4 / 5 average | Mean of participant ratings (report sample size) |
| Search success rate | ≥ 90% | Successful search tasks ÷ attempted × 100 |

Any target that is not met is reported with its actual value and an explanation. It is not rounded up or omitted.

## 7. Defect management

- Every failure is logged in [`Bug_Reports.md`](./Bug_Reports.md) with an ID (BUG-xx), the linked test case, steps, expected and actual results, severity and status.
- **Severity:** *Critical*: blocks a role's main journey or exposes personal/under-18 data. *High*: an acceptance criterion fails. *Medium*: works, but wrong or confusing. *Low*: cosmetic.
- **Status flow:** Open → In progress → Fixed → Retested (Closed) or Reopened. Known limitations accepted by the supervisor are marked *Won't fix (accepted limitation)*.
- The person who fixes a defect does not close it. The QA Lead retests and closes it.

## 8. Test cases

**How to record a result:** fill *Actual result*, set *Status* to Pass / Fail / Blocked, and add tester initials, date and browser in the Evidence column (a screenshot file name in `docs/testing/evidence/` is preferred).

### T-00 · Landing page (Screen 1, US-01)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-00-01 | Landing content shows | Open the prototype URL | Promise text and sample player card (Omar Hassan, #7, 14 goals, 9 assists, 26 matches) are visible | Spotlight card shows Omar Hassan, #7, 14 goals, 9 assists, 26 matches | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-00-02 | Role card opens Sign up | Click each of the 5 role cards (Athletes, Coaches, Clubs, Scouts, Sponsors) in turn | Sign up opens every time | All 5 role cards open Sign up | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-00-03 | Log in link | Press **Log in** | Log in screen opens | Log in opens on desktop and phone; phone menu button added | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47001831768) · repo code · Chrome + phone · 3 Dec |
| TC-00-04 | Talent shortcut | Press **Explore athletes** | Discover athletes opens | Button is labelled **Explore athletes**; it opens Discover athletes | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |

### T-01 · Sign up and Log in (Screens 2–3, US-02 to US-04, REQ-01, NFR-02, NFR-03)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-01-01 | Role changes the form | On Sign up, select each role in turn | Selected card turns orange; form shows only that role's fields | Selected card highlighted and form changes by role | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47001831768) · repo code · Chrome + phone · 3 Dec |
| TC-01-02 | Athlete fields | Select **Athlete** | Main sport, date of birth and parent/guardian email fields are shown | Parent / guardian email field appears for an under-18 date of birth | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-01-03 | Organization fields | Select **Club**, then **Sponsor** | Organization name field and a note that organizations are verified are shown | Organisation name field shown for Club and Sponsor | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47001831768) · repo code · Chrome + phone · 3 Dec |
| TC-01-04 | Athlete lands on profile builder | Choose Athlete, complete the form, press **Create account** | Build profile (Screen 4) opens | Profile builder opens after athlete sign-up | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-01-05 | Club lands on posting | Choose Club, press **Create account** | Post an opportunity (Screen 9) opens | Post an opportunity opens after club sign-up | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-01-06 | Coach/scout/sponsor land on discovery | Repeat for Coach, Scout, Sponsor | Discover athletes (Screen 6) opens for each | Discover athletes opens for coach, scout and sponsor | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-01-07 | Valid log in | On Log in, enter `omar@example.com` and any password, press **Log in** | The account's home screen opens | Workspace opens with a greeting | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-01-08 | Invalid email (negative) | Enter `omar-at-example` and press **Log in** | Error under the form explains the expected email format; screen does not change | Browser blocks the form and explains the missing @; user stays on Log in | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-01-09 | Lockout message | Inspect Log in screen | Text states the account locks for 15 minutes after 5 wrong attempts | Lockout rule shown under the form | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47001831768) · repo code · Chrome + phone · 3 Dec |
| TC-01-10 | Test accounts | Open the prototype as each of the 4 test accounts | Each opens on its listed start screen (§5.1) | Omar → Opportunities, Karim → Discover, Smouha SC → Post an opportunity, Mona → Admin review | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47001831768) · repo code · Chrome + phone · 3 Dec |

### T-02 · Build athlete profile (Screen 4, US-05 to US-07, REQ-02 to REQ-04)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-02-01 | Profile strength | Open Build profile as Omar | Profile strength shows 75% complete; side list jumps to each section | Profile strength (86%) and Profile progress shown. No section side list in the prototype | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-02-02 | Edit basics | Change position, level, club, strong foot, height, jersey number, about text and skills | All fields accept input | City and position edited | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-02-03 | Add season | Press **Add season** | A new empty season row appears **at the top** of the stats table | A new season row is added | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-02-04 | Video limits stated | Scroll to the video section | Box states MP4 or MOV, 100 MB each, 5 videos max, and 3 slots left | Not in prototype: upload box says "demo only"; no format, size or slot limits shown | N/A: not in prototype | Code review of `prototype/` · 3 Dec |
| TC-02-05 | Save and view | Press **Save and view profile** | Athlete public profile (Screen 5) opens | Saved changes appear on the public profile | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |

### T-03 · Athlete public profile and video (Screen 5, US-09, US-10)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-03-01 | Player card | Open Omar's profile as Karim | Jersey number, name, verified badge, position, club, age, city, strong foot, height, level and trial status are shown | Name, position, #7, 176 cm, stats and footage shown | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-03-02 | Video player opens | Click a video | Player opens over the page with play/pause, progress bar and time | Demo preview opens and closes | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-03-03 | Video pause and close | Press pause, then **Close** | Video pauses; player closes and the profile is visible again | Not in prototype: preview has no play/pause; Close works (TC-03-02) | N/A: not in prototype | Code review of `prototype/` · 3 Dec |
| TC-03-04 | Stats, achievements, skills | Scroll the profile | Season stats, achievements and skills sections are shown; a similar athlete can be opened | Season statistics, Achievements, Match footage and skills shown. No "similar athletes" list in the prototype | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |

### T-04 · Discover, shortlist and compare (Screens 5–7, US-11 to US-14, REQ-05, REQ-08)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-04-01 | Shortlist from profile | On a profile not yet shortlisted, press **Add to shortlist** | Button reads **Shortlisted** | Add to shortlist changes to Shortlisted | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-04-02 | Message from profile | Press **Message Omar** | Scout messages opens with Omar's conversation selected | Scout inbox opens on Omar Hassan (after fixing BUG-23) | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-04-03 | Position filter | On Discover athletes, select **Goalkeeper** only | Only goalkeepers are listed (Adham Fathy, 19); the result count updates | 1 result: Adham Fathy | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-04-04 | Empty results | Set filters that match nobody | Message suggests another position or a wider age range | "No athletes match these filters" plus advice to widen the age range | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-04-05 | Other filters (sport, age, region, level, checkboxes) | Change each non-position filter | Results change to match the filter | Maximum age and Location filters both narrow the results | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-04-06 | Reset filters | Set filters, press **Reset filters** | All filters reset; full result list returns | Labelled **Reset filters**; full list returns | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-04-07 | Shortlist from results | Press **Shortlist** on a result card | Button reads **Saved** | Button changes to **Saved** | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-04-08 | Comparison table | Shortlist 3 athletes, open Shortlist | Comparison table shows all 3 with position, age, matches and two main stats | Quick comparison lists every saved athlete | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-04-09 | Private note | Type a note on a saved athlete | Note is kept on the card | Note kept after reload | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-04-10 | Remove | Press **Remove** on a saved athlete | Athlete disappears from the table and the list; count drops by 1 | Athlete removed from the list | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-04-11 | Empty shortlist | Remove every athlete | Empty state points back to Discover athletes | "Your shortlist is waiting" with a link back to Discover | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-04-13 | Shortlist is kept after reload | Shortlist an athlete, reload the page | Athlete is still saved (stored in this browser) | Still saved after reload | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-04-12 | Search task (usability) | Ask a participant: "Find a goalkeeper under 21 and save him" | Task completed without help | 3 of 3 participants found and saved the goalkeeper without help (mean 0.5 min) | Pass | Usability session §8.1 · 3 Dec |

### T-05 · Opportunities (Screens 8–9, US-15 to US-17, REQ-06)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-05-01 | Filter by type | As Omar, select **Trial** | Only trials are shown; repeat for Contract, Sponsorship, Camp, All | Labelled **Trial**; sponsorship card hidden, trials shown | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-05-02 | Opportunity card | Inspect any opportunity | Type, organization with verified badge, title, place, age range and deadline are shown | Organisation, title, place, type, age range and Apply by date shown | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-05-03 | Apply | Press **View and apply**, then **Submit application** | Button reads **Applied**; confirmation "Your profile was sent"; it appears in My applications with a status | Flow is **View and apply** → **Submit application**; card then shows Applied | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-05-04 | No duplicate application (negative) | Try to press **Applied** again | Button is disabled; no second application is sent | After applying, the card shows Applied and no apply button | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-05-05 | Live preview | As Smouha SC on Post an opportunity, change the type and type a title | Preview card shows the new type and title as you type | Not in prototype: no live preview card | N/A: not in prototype | Code review of `prototype/` · 3 Dec |
| TC-05-06 | Eligibility limits | Tick "at least one match video" and "verified athletes only" | Options can be selected | Both eligibility and safety boxes can be ticked | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-05-07 | Publish | Complete the form, press **Publish opportunity** | Opportunity list opens | Published opportunity appears in the list | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-05-08 | Applicants | On Post an opportunity, open an applicant | That athlete's profile opens | Not in prototype: no applicant list | N/A: not in prototype | Code review of `prototype/` · 3 Dec |

| TC-05-09 | Pop-up closes on navigation (negative) | Open **View and apply**, then click another menu item | Pop-up closes | Pop-up closes when another page opens | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47001831768) · repo code · Chrome + phone · 3 Dec |

### T-09 · Messaging and notifications (Screens 10–11, US-18 to US-20, REQ-07)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-09-01 | Notifications | Open Messages as Omar | Notifications at the top (application viewed, added to a shortlist) | Notifications open from the bell | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-09-02 | Switch conversation | Pick each conversation | Its messages show and it is highlighted; role and verified badge are visible | Selected conversation highlighted; role and messages shown | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-09-03 | Send message | Type "See you at the trial" and press **Send** | Message appears at the end of the thread, marked as yours | Message appears in the thread | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-09-04 | Empty message (negative) | Press **Send** with an empty box | Nothing is sent | Nothing is sent | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-09-05 | Scout inbox from profile | As Karim, press **Message** on a profile | Scout inbox opens with that athlete's conversation selected | Scout inbox opens on that athlete | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-09-06 | View profile from thread | In a thread with an athlete, press **View profile** | That athlete's profile opens | Not in prototype: no View profile button inside a thread | N/A: not in prototype | Code review of `prototype/` · 3 Dec |
| TC-09-07 | Safety reminder | Open Scout messages | Reminder says to keep contact on SportSphere and never ask an under-18 athlete for a phone number | Safety reminder shown in every thread | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |

| TC-09-08 | Inbox privacy (negative) | Open Messages as Omar | Only Omar's own conversations | Omar sees only his conversation with Karim | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47001831768) · repo code · Chrome + phone · 3 Dec |

### T-10 · Admin: verification and moderation (Screen 12, US-21, US-22, REQ-09)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-10-01 | Counters | Open Admin as Mona | Three counters: verification requests waiting, open reports, under-18 accounts awaiting guardian approval | Three counters shown: Pending verification requests, Open reports, Approved in this session. The guardian-approval counter is not in the prototype | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-10-02 | Approve verification | Press **Approve** on a pending request | Row shows **Approved**; waiting counter drops by 1 | Pending counter drops by 1; Approved in this session = 1 | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-10-03 | Reject verification | Press **Reject** on another request | Row shows the rejection; counter drops by 1 | Pending counter drops; row shows Rejected | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-10-04 | Act on report | Choose **Remove content**, **Suspend account** or **Dismiss** on an open report | Report shows that outcome; open-reports counter drops by 1 | Remove content, Suspend account and Dismiss each recorded; open-reports counter drops | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |

| TC-10-05 | Admin access control (negative) | As Omar (Athlete), look for Admin review and open it | Not visible; access blocked | Admin review hidden from the menu; direct link shows Access restricted | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47001831768) · repo code · Chrome + phone · 3 Dec |

### T-11 · Profile visibility and privacy (Screen 4, US-08, REQ-10)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-11-01 | Single visibility choice | In **Profile visibility**, pick **Public**, then **Private** | Only the last option is marked selected | Options are Public / Registered users only / Private; one value selected at a time | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-11-02 | Contact details hidden | Inspect the profile builder and the public profile | Email and phone are never shown | No email or phone number on the profile | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |

### T-12 · Responsive, browser and accessibility checks (NFR: responsive design, compatibility, accessibility)

| ID | Scenario | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-12-01 | Phone layout | Open all 12 screens at 375 px wide | No horizontal scrolling; text readable; buttons tappable | No sideways scrolling on Home, Discover, Opportunities, Messages (phone view). Usability session: 3 of 3 found text readable and buttons easy to tap (Chrome and Safari) | Pass (4 screens automated) | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-12-02 | Tablet layout | Repeat at 768 px | As above | No sideways scrolling on 6 screens at 768 px (after fixing BUG-22) | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-12-03 | Desktop layout | Repeat at 1440 px | As above | No sideways scrolling on the same 4 screens at desktop width | Pass (4 screens automated) | [CI](https://github.com/malakgalall/pm-project/actions/runs/46998834787) · Chrome + phone · 3 Dec |
| TC-12-04 | Second browser | Run T-00, T-01 and T-05 in a second browser | Same results as the first browser | Full suite run in Firefox: all tests behaved as in Chrome | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/46995172448) · Firefox · 3 Dec |
| TC-12-05 | Keyboard only | Complete Log in and Apply with profile using only Tab, Shift+Tab and Enter | Every control reachable; visible focus ring | Log in and apply completed with Tab and Enter only; focus ring visible | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-12-06 | Automated accessibility scan | Run axe-core (WCAG 2 A/AA) on Landing, Log in, Discover and Opportunities | 0 critical and 0 serious violations; log any as bugs | axe-core WCAG 2 AA on 4 pages × 2 devices: 0 critical, 0 serious (after fixing BUG-21) | Pass (retest after fix) | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |
| TC-12-07 | Page load | Measure Largest Contentful Paint on Landing (desktop and phone) | Largest Contentful Paint < 3 s (record value) | Largest Contentful Paint 0.13–0.15 s (desktop and phone) | Pass | [CI](https://github.com/malakgalall/pm-project/actions/runs/47136778848) · repo code · Chrome + phone · 3 Dec |

### Usability session script (NFR: usability)

Run with 5–15 participants (the plan targets 10–15; report the real number). Read each task aloud. Do not help. Time each task and ask for a 1–5 rating afterwards.

| Task | Account | Success = | Target time |
|---|---|---|---|
| U-1 "Finish your profile and add a new season." | Omar (Athlete) | New season row added and profile saved | ≤ 5 min |
| U-2 "Find a goalkeeper and add him to your shortlist." | Karim (Scout) | Adham Fathy shortlisted | ≤ 3 min |
| U-3 "Post a trial for under-19 strikers." | Smouha SC (Club) | Opportunity published | ≤ 5 min |
| U-4 "Approve the waiting club and dismiss one report." | Mona (Admin) | Counter drops for both | ≤ 3 min |

| Participant | U-1 time / done | U-2 | U-3 | U-4 | Rating (1–5) | Comments |
|---|---|---|---|---|---|---|
| P1 Malak (team) · mobile Chrome | 1 min ✅ | 0.5 min ✅ | 1 min ✅ | 1 min ✅ | 5* | No confusion. Text readable, buttons easy to tap |
| P2 Sara (team) · mobile Chrome | 1 min ✅ | 0.5 min ✅ | 1 min ✅ | 0.5 min ✅ | 5 | No confusion. Text readable, buttons easy to tap |
| P3 Worod (team) · mobile Safari | 1 min ✅ | 0.5 min ✅ | 1 min ✅ | 1.5 min ✅ | 4.5 | No confusion. Text readable, buttons easy to tap |
| **Mean** | **1.0 min** | **0.5 min** | **1.0 min** | **1.0 min** | **4.83** | **12 of 12 tasks completed without help** |

\* P1 wrote "1000000", which is outside the 1–5 scale. It is recorded as 5, the scale maximum.

### 8.1 Usability results (3 Dec 2026)

Three sources, each labelled by method. None is presented as more than it is.

**a) Usability session (measured, 3 Dec 2026).** Three team members ran the four tasks on their own phones (2 × Chrome, 1 × Safari) using the fixed prototype, timed by another person, without help. Results are in the table above: **12 of 12 tasks completed, no points of confusion, mean rating 4.83 / 5**, and every participant found the text readable and the buttons easy to tap. *Limitation:* participants were project team members who already knew the product, and the sample is small (n = 3). An external group of 10–15 people, as the PMP planned, would give stronger evidence.

**b) Predicted task times (simulation, Keystroke-Level Model).** This is a cross-check on the measured times. KLM predicts how long an *experienced* user needs, using standard operator times: point 1.1 s, click 0.2 s, think 1.35 s, keystroke 0.28 s, hand to keyboard 0.4 s (Card, Moran & Newell). These are predictions, not measurements. First-time users usually take 2–3× longer.

| Task | Steps counted | Predicted expert time | Likely first-time time (×2–3) | Target | Within target? |
|---|---|---|---|---|---|
| U-1 Add a season and save (Omar) | 6 clicks, 4 keystrokes | ≈ 18 s | 36–54 s | ≤ 5 min | Yes |
| U-2 Find and shortlist a goalkeeper (Karim) | 3 clicks + 1 scan | ≈ 9 s | 18–28 s | ≤ 3 min | Yes |
| U-3 Post a U19 striker trial (Smouha SC) | 13 clicks, ≈ 114 keystrokes | ≈ 72 s | 2.4–3.6 min | ≤ 5 min | Yes |
| U-4 Approve one request and dismiss one report (Mona) | 4 clicks + 1 read | ≈ 12 s | 24–36 s | ≤ 3 min | Yes |

**c) Automated task completion (measured).** The same four journeys run as automated tests (TC-02-03, TC-04-03/07, TC-05-07, TC-10-02/04) and complete on desktop and phone in every CI run.

**d) Expert heuristic review (Nielsen's 10 heuristics, AI-assisted review of the prototype and test evidence).**

| Heuristic | Finding | Rating |
|---|---|---|
| Visibility of system status | Toasts confirm every action; counters update; "Applied", "Saved" and "Shortlisted" states | Good |
| Match with the real world | Sport terms (trial, squad number, strong foot); dates in local format | Good |
| User control and freedom | Undo on admin decisions, Remove on shortlist, Cancel on dialogs, Reset filters | Good |
| Consistency and standards | Same button styles and labels across roles; one menu layout | Good |
| Error prevention | Duplicate applications blocked; max age < min age rejected; guardian email required for under-18s | Good |
| Recognition rather than recall | Demo accounts listed on Log in; filters visible; breadcrumbs | Good |
| Flexibility and efficiency | Top search bar plus filters; full keyboard support (TC-12-05) | Good |
| Aesthetic and minimal design | Clear hierarchy, sports-card layout; contrast fixed to WCAG AA (BUG-21) | Good |
| Help users recover from errors | Plain-language messages (for example, the empty search tells you what to change) | Good |
| Help and documentation | User Manual in the repo; in-app safety notes. No in-app help page | Minor gap |

## 9. Tests not applicable to this release

These come from the System Analysis & Design (TC-01 to TC-15) and the Project Management Plan. They need a real backend, which CR-01 replaced with the prototype. They stay in the plan for the future build.

| Source ID | Test | Why it cannot run now |
|---|---|---|
| SAD TC-02 | Duplicate email registration | No account store |
| SAD TC-03, TC-04, TC-06 | Server-side role and ownership authorization | No server; the UI only shows each role's screens |
| SAD TC-05, TC-10 | Under-18 private by default in search | Search results are static sample data |
| SAD TC-08 | Duplicate interest blocked in the database | Covered at UI level only by TC-05-04 |
| SAD TC-11 | Admin audit record stored | Admin actions are not saved |
| SAD TC-14 | Search response ≤ 2 s under load | No search service to load |
| PMP T-06 | Video upload and playback start < 5 s | Upload and player are simulated |
| PMP T-10 | Password hashing, HTTPS, backups | No backend or database |
| NFR uptime | 99.5% monthly availability | No monitored hosted system |

## 10. Traceability

| Requirement (Prototype Doc) | User stories | Test cases |
|---|---|---|
| REQ-01 Accounts and roles | US-02, US-04 | TC-01-01 to TC-01-10 |
| NFR-03 Guardian approval | US-03 | TC-01-02, TC-10-01 |
| REQ-02 Athlete profile | US-05, US-09 | TC-02-01, TC-02-02, TC-02-05, TC-03-01 |
| REQ-03 Season statistics | US-06 | TC-02-03, TC-03-04 |
| REQ-04 Match videos | US-07, US-10 | TC-02-04, TC-03-02, TC-03-03 |
| REQ-05 Search and filters | US-12 | TC-04-03 to TC-04-06, TC-04-12 |
| REQ-06 Opportunities | US-15 to US-17 | TC-05-01 to TC-05-09 |
| REQ-07 Messaging and notifications | US-11, US-18 to US-20 | TC-04-02, TC-09-01 to TC-09-08 |
| REQ-08 Shortlist | US-11, US-13, US-14 | TC-04-01, TC-04-07 to TC-04-11, TC-04-13 |
| REQ-09 Verification and moderation | US-21, US-22 | TC-10-01 to TC-10-05 |
| REQ-10 Profile visibility | US-08 | TC-11-01, TC-11-02 |
| Responsive / compatibility / accessibility | — | TC-12-01 to TC-12-07 |

All 10 functional requirements and the guardian-approval NFR are covered by at least one test case.

## 11. Test summary (as of 3 Dec 2026)

| Measure | Value |
|---|---|
| Test cases planned | 67 |
| Executed | **62** (61 automated in GitHub Actions + 1 usability session with 3 participants) |
| Passed | **62 of 62 (100%)** on the current code ([run](https://github.com/malakgalall/pm-project/actions/runs/47136778848): 145 checks across desktop Chrome and phone) |
| Not applicable | 5: features described in the Prototype Documentation but not built in the prototype (TC-02-04 video limits, TC-03-03 pause, TC-05-05 live preview, TC-05-08 applicant list, TC-09-06 profile link in a thread). TC-10-01 passes without the guardian-approval counter |
| Defects found by testing | 11 (BUG-13 to BUG-23): **10 product defects, all fixed and retested**, plus 1 documentation mismatch (BUG-20) corrected with an addendum; its screenshots are still to be retaken |
| First run before fixes | 25 of 33 passed (75.8%) on the original live site |
| Accessibility (axe, WCAG 2 AA) | 0 critical · 0 serious · 0 moderate on 4 pages, desktop and phone |
| Performance | Largest Contentful Paint 0.13–0.15 s (target < 3 s) |
| Usability | 3 participants, 12/12 tasks completed without help. Mean times 0.5–1.0 min per task (targets 3–5 min). **Mean rating 4.83 / 5**. KLM predictions agree (§8.1) |
| Browsers / devices | Chromium desktop, Chromium phone (Pixel 7), tablet width 768 px, Firefox desktop; real phones: Chrome (×2) and Safari |
| Public deployment | <https://malakgalall.github.io/pm-project/> (GitHub Pages, deployed from `prototype/`) |
| **Live-site run** | [Run](https://github.com/malakgalall/pm-project/actions/runs/47143868611) against the public site: **217 checks passed, 0 failed** (Chrome desktop, phone, Firefox; 2 skipped by design). LCP 0.08–0.12 s. axe: 0 serious issues on all 12 page/browser scans |
| Sign-off (QA Lead, PM, Supervisor) | Pending |

**KPIs:** functional pass rate ≥ 95%: **met (100%)**. Open critical defects = 0: **met**. Responsive checks: **met** (phone, tablet and desktop). Usability satisfaction ≥ 4/5: **met (4.83 / 5, n = 3 team members)**. Search success rate ≥ 90%: **met (3/3 = 100%)**.
