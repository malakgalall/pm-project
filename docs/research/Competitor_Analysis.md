# SportSphere — Competitor and Reference Platform Analysis

| Field | Value |
|---|---|
| Deliverable | WBS 2.1 "Review comparable platforms": competitor/reference summary (Project Management Plan §4); "competitor review" technique (AthleteConnect Requirements Gathering, §3) |
| Version / date | v1.0, 5 December 2026 |
| Platforms reviewed | Hudl, Teamworks, LinkedIn (the three named in WBS 2.1) |
| Method | Desk review of each platform's public website, help pages and published pricing, plus independent sources where the platform does not publish a figure |

> **Timing, stated honestly.** The plan scheduled this review for week 2 (late October 2026). It was completed on 5 December 2026, during final documentation. So it **did not shape the original requirements**. It is used here to check SportSphere's positioning after the fact and to guide phase 2. Following the plan's instruction, SportSphere does **not** claim feature parity with these platforms.

---

## 1. The three platforms at a glance

### Hudl: team video and recruiting
- **What it is:** video capture, analysis and recruiting for teams at every level ([hudl.com](https://hudl.com/)).
- **How athletes appear:** when a team joins Hudl, every athlete gets a public profile to share highlights, stats and scores ([Athlete's Guide](https://www.hudl.com/resources/stepbystep/athletes-guide-to-hudl)).
- **Who uploads video:** coaches and administrators upload game or practice video; athletes then make highlights and opt in to a recruiting profile so college coaches can find them ([Hudl athletes FAQ](https://www.hudl.com/athletes)).
- **Messaging:** athletes can contact college coaches, and coaches can message athletes, on the platform ([Recruiting guide](https://www.hudl.com/support/athletes-guide-to-hudl/guides/recruiting)).
- **Price (paid by the team):** youth teams from US$400 a year (Bronze) or US$1,000 (Silver) ([youth pricing](https://hudl.com/youth-football)); a single high-school team package US$3,300 a year ([high-school pricing](https://hudl.com/pricing/high-school/hudl)).

### Teamworks: the organisation's operating system
- **What it is:** a platform for sports organisations covering the athlete lifecycle, from recruiting to performance analytics ([CB Insights](https://www.cbinsights.com/company/teamworks-innovations)). Products include recruiting, compliance, performance, nutrition and a "General Manager" tool for budgets and contracts ([product suite](https://platform.softwareone.com/vendor/teamworks/VND-7199-5516)).
- **Recruiting:** helps staff identify and evaluate prospects, and tracks recruiting activity for compliance ([Teamworks Recruiting](https://teamworks.com/recruiting)).
- **Reach:** reported as used by 99% of NCAA Division I athletic departments and more than 6,500 elite teams ([CB Insights](https://www.cbinsights.com/investor/teamworks-innovations)); recruiting is expanding to professional teams in Asia-Pacific ([Teamworks APAC](https://explore.teamworks.com/recruiting-apac)).
- **Price:** not published; sold to organisations.

### LinkedIn: general professional network
- **What it is:** a professional social network and job site ([eSafety Commissioner](https://esafety.gov.au/key-topics/esafety-guide/linkedin)).
- **Minimum age:** 16, or higher where local law requires parental consent ([User Agreement summary](https://conductatlas.com/platform/linkedin/linkedin-user-agreement/service-eligibility-and-minimum-age/)).
- **Price:** free basic account; Premium is paid and may be tried free for a month ([LinkedIn Help](https://www.linkedin.com/help/learning/answer/71)). Premium Career has been reported at about US$40 a month ([2026 review](https://bestjobsearchapps.com/articles/en/linkedin-review-2026-pricing-features-and-who-it-suits)); prices vary by country.
- **Messaging:** free accounts can message 1st-degree connections only ([2026 review](https://bestjobsearchapps.com/articles/en/linkedin-review-2026-pricing-features-and-who-it-suits)).

---

## 2. Side-by-side comparison

"Assessment" marks our own judgement, made from the sources above, where no source states it directly.

| Criterion | Hudl | Teamworks | LinkedIn | SportSphere (prototype) |
|---|---|---|---|---|
| Built for | Teams and their athletes | Sports organisations (staff) | All professionals | Athletes **and** clubs, coaches, scouts, sponsors |
| Who pays | The team (from US$400/year) | The organisation (price on request) | User (free; Premium paid) | Not yet decided |
| Athlete profile | Yes, once the team is on Hudl | Staff-side records, not a public athlete profile (assessment) | General career profile, not sports-specific (assessment) | Yes; athlete creates it directly |
| Match video | Core strength (capture, analysis, highlights) | Not core | Can post media (assessment) | Demo only (phase 2) |
| Talent search | Recruiters search opted-in athletes | Staff evaluate prospects | General people search | Search and filter by position, age, location |
| Opportunities (trials, contracts, sponsorships, camps) | Not a listings marketplace (assessment) | Internal recruiting workflow | Job listings (general) | Yes: post, browse, apply |
| Messaging | Athlete ↔ college coach | Recruiting communications | 1st-degree only on free plan | In-platform, one conversation per pair |
| Under-18 safeguards | Used by youth and high-school teams; safeguards not reviewed here | Not reviewed | Not allowed under 16 | Guardian email for under-18s, contact details hidden, safety reminder, on-platform contact only |
| Verification | Not reviewed | Organisation accounts | Not reviewed | Admin verifies organisations before they contact athletes |
| Main market | US school and college recruiting, global teams (assessment) | US college and pro teams, expanding to Asia-Pacific | Global | Egyptian grassroots and academy sport (sample data) |

---

## 3. What this means for SportSphere

### Where SportSphere is different
1. **Athlete-first entry.** On Hudl, athletes depend on their team's subscription and their coaches uploading video. SportSphere lets an athlete build a profile alone. This matters for players outside big academies, the group the problem statement targets.
2. **All sides in one place.** Hudl centres on college recruiting, Teamworks on staff operations, LinkedIn on general careers. SportSphere joins athletes, clubs, coaches, scouts and sponsors, with one opportunities marketplace.
3. **Safeguarding minors by design.** LinkedIn excludes under-16s. SportSphere is built for under-18 athletes, with guardian involvement, hidden contact details and on-platform messaging (verified by tests TC-01-02, TC-11-02 and TC-09-08).
4. **Local focus.** The sample data, clubs and cities target Egyptian sport, which the reviewed platforms do not focus on (assessment).

### Where competitors are clearly stronger
- **Hudl:** video capture and analysis, and a large library of athletes and teams.
- **Teamworks:** deep tools for organisations (compliance, performance, finance) and wide adoption.
- **LinkedIn:** network size, and a profile most professionals already have.
- **All three** are live products with real users. SportSphere is a prototype with no backend, no real video and no live users yet.

### Recommendations for phase 2
1. **Don't compete on video analysis.** Keep video to simple upload and playback, and consider linking to existing highlight reels.
2. **Lead with safeguarding and verification** as the main differentiator for parents, academies and federations.
3. **Validate the athlete-first model** in the planned pilot with 10–15 external athletes and coaches, including who would pay.
4. **Decide the business model** (free for athletes, paid for organisations, or sponsorship-funded) before building payments, which are out of scope today.

---

## 4. Limitations of this review
- Desk research only: no product trials, interviews with users of these platforms, or paid-feature testing.
- Prices are public list prices in USD and change by country and over time.
- Features not found in public sources are marked "not reviewed" rather than assumed absent.
- Completed after the requirements baseline (see the timing note at the top).

## Sources
- Hudl: [home](https://hudl.com/), [athletes FAQ](https://www.hudl.com/athletes), [Athlete's Guide](https://www.hudl.com/resources/stepbystep/athletes-guide-to-hudl), [recruiting guide](https://www.hudl.com/support/athletes-guide-to-hudl/guides/recruiting), [youth pricing](https://hudl.com/youth-football), [high-school pricing](https://hudl.com/pricing/high-school/hudl)
- Teamworks: [recruiting](https://teamworks.com/recruiting), [APAC recruiting](https://explore.teamworks.com/recruiting-apac), [product suite (SoftwareOne)](https://platform.softwareone.com/vendor/teamworks/VND-7199-5516), [CB Insights company](https://www.cbinsights.com/company/teamworks-innovations), [CB Insights investor](https://www.cbinsights.com/investor/teamworks-innovations)
- LinkedIn: [Help: free vs Premium](https://www.linkedin.com/help/learning/answer/71), [eSafety guide](https://esafety.gov.au/key-topics/esafety-guide/linkedin), [User Agreement minimum age (ConductAtlas)](https://conductatlas.com/platform/linkedin/linkedin-user-agreement/service-eligibility-and-minimum-age/), [2026 pricing review](https://bestjobsearchapps.com/articles/en/linkedin-review-2026-pricing-features-and-who-it-suits)
