# Week 12 — Lab report

**Name:** Malik Bakdaulet

**Group:** 16:00-19:00

**Date:** 2026-12-07

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | new |
| Baseline commit — Part 1, step 5 | `151f9de` |
| Code-based stack (language, framework, test runner) | HTML, CSS, JavaScript, no framework, Node.js v26.13.0 built-in test runner. |
| Low-code builder | Google Sheets, free plan. |
| Assistant (tool) | ChatGPT for earlier guidance; Codex for contract completion, implementation, review, testing, and documentation. |
| Its exact model (with its version, or `not displayed`) | GPT-6.2 for earlier ChatGPT guidance (as previously recorded); Codex implementation model version not displayed. |
| Where the code build ran (Bolt.new / my computer / Codespace) | Local macOS computer, Python loopback server, and Chrome. |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `151f9de` |
| The availability function (file and name) | None. Starting from a new project. |
| The booking data the page holds now | None. The baseline application directory is empty. |
| The behaviour I expect, in one sentence | The application should check room availability according to the common contract. |

### 2.2 The existing checks

```text
none: this is a new project with no existing source code or automated tests at the baseline commit.
```

### 2.3 The baseline screenshot

There is no existing application to display because the starting point is new. The baseline consists of the assignment template and an empty app directory.

---
## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check the availability of a campus room by selecting a start time and duration, so that I can find a suitable time without overlapping existing bookings.

### 3.2 SC1–SC6, for both builds

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Compare the start and now fields and show “Choose a start time later than now” for `past_time`. | Compare the start and now cells and show the same message for `past_time`. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Validate the duration input and show positive whole-minute guidance for `invalid_time` or the 120-minute limit for `too_long`. | Validate the duration cell and show the same guidance in the message cell. |
| SC3 | Overlapping bookings are unavailable. | Compare the interval against B1 and B2 with strict inequalities and identify the overlapping booking. | Compare using the same inequalities and identify the matching booking in the message cell. |
| SC4 | Blocked room is unavailable. | A checked room status returns `room_blocked` and displays “Room A-101 is blocked.” | A checked status cell returns `room_blocked` and shows the same message. |
| SC5 | Display a clear decision without changing existing bookings. | Display availability, reason code and message without modifying bookings. | Display calculated results in separate cells without modifying bookings. |
| SC6 | Invalid input receives understandable feedback. | Use the message output to explain invalid times or durations. | Use the message cell to explain invalid times or durations. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | HH:MM, same day | Time input | Time input cell |
| `durationMinutes` | Whole number of minutes | Number input | Numeric input cell |
| `roomBlocked` | yes / no | Checkbox | Checkbox cell |
| `now` | HH:MM, same day | Time input, default 09:00 | Time input cell, default 09:00 |
| `bookings` | Fixed booking list | Immutable booking data | Fixed booking table |
| `isAvailable` | true / false | Result display | Boolean formula cell |
| `reasonCode` | One of the six fixed reason codes | Result display | Formula cell |
| `message` | Understandable text | Text result | Formula cell |

**Fixed data**

- Room: Room A-101.
- B1: 10:00–11:00.
- B2: 14:00–15:00.
- Current time: 09:00.
- Room blocked: no, unless specified.

**Rule priority**

1. `invalid_time` — invalid duration, non-integer duration, duration less than or equal to zero, or end after 24:00.
2. `past_time` — start is not later than now.
3. `too_long` — duration exceeds 120 minutes.
4. `room_blocked` — room is blocked.
5. `overlap` — start is before an existing booking's end and end is after its start.
6. `available` — none of the previous conditions apply.

All cases use 09:00 for `now` and `roomBlocked` defaults to no. The end is start plus duration. A request that ends exactly when a booking starts, or starts exactly when it ends, is adjacent and does not overlap. Availability checks must never modify the existing bookings.

---
## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/validation.mjs` — `validateRequest` | Parses same-day times and validates positive whole minutes and the end-of-day boundary. |
| Availability calculation | `app/availability.mjs` — `checkAvailability` | Applies the fixed rule order and checks the requested interval against immutable B1 and B2. |
| UI display | `app/ui.mjs` — submit handler | Reads the form and displays the three outputs and the bookings using text nodes. |

### 4.2 How to run it

From the repository root, start the local server and open http://127.0.0.1:8765/ in a browser.

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory week-12/app
```

Run the automated suite from the repository root in another terminal.

```sh
node --test week-12/app/availability.test.mjs
```

Final Node.js run summary (verbatim):

```text
ℹ tests 13
ℹ suites 0
ℹ pass 13
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 67.124667
```

The runner counts the shared-contract parent test in the total: T1–T8 are eight subtests, and four additional tests cover adjacent boundaries, a B2 conflict, midnight, precedence, and malformed inputs.

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Context supplied in this chat: the common contract in week-12/README.md §3.

Act as a software engineering assistant. Implement the Smart Campus availability contract in a local HTML, CSS, and JavaScript project on macOS. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
index.html defines the form and the result region, and styles.css lays them out for desktop and narrow viewports. validation.mjs validates times and durations. availability.mjs keeps the fixed booking data and evaluates the ordered rules. ui.mjs reads the controls and uses text nodes to display the result. availability.test.mjs exercises T1–T8 and checks precedence, boundary cases, and invalid inputs. The checker covers one fictional room and one day. It returns a decision and has no mechanism for making a reservation. The browser requires a local HTTP server to load the JavaScript modules. Node reported 13 passes. Chrome independently showed the expected result for all eight shared cases.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/index.html` | Semantic form, status output, and local-only content policy | accept | Chrome submitted all four controls and displayed all three contract outputs. |
| `app/styles.css` | Responsive layout and focus styles | accept | Both captured viewports fit the page without horizontal overflow. |
| `app/validation.mjs` | Same-day time and duration validation | accept | Automated checks covered invalid inputs and allowed an end at 24:00. |
| `app/availability.mjs` | Fixed data and ordered decision rules | modify | Removed duplicate numeric booking times during review so both the display and overlap logic use the same data. |
| `app/ui.mjs` | Form submission and rendering | accept | Chrome displayed the expected outcomes and rendered untrusted input feedback as text. |
| `app/availability.test.mjs` | Shared cases and additional edge cases | modify | Updated T8 to assert the final booking representation and reran the suite. |
| `evidence/code-desktop.png` | Chrome screenshot of T1 | accept | Visually checked the controls, result, and both bookings. |
| `evidence/code-narrow.png` | Chrome screenshot of T2 | accept | Visually checked the stacked layout, result, and both bookings. |
| `lab-report.md` | Recorded implementation, timings, and evidence | accept | The entries match the source, observed results, and phase timestamps. |
| `AI_USAGE.md` | Recorded Codex work for the completed stages | accept | Student attestations remain available for the student's own review. |

These decisions record Codex's review. The student's independent review and attestations are pending.

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`evidence/code-desktop.png` shows T1 at 1280 × 800 in Chrome. `evidence/code-narrow.png` shows T2 at 390 × 844 using Chrome's device emulation. The schedule moves below the form at phone width. Both captures passed a horizontal overflow check.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `true` · `available` · 11:30–12:30 | PASS | Google Sheets stage pending. | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `false` · `overlap` · B1 10:00–11:00 | PASS | Google Sheets stage pending. | NOT RUN |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `false` · `room_blocked` · Room A-101 is blocked. | PASS | Google Sheets stage pending. | NOT RUN |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `false` · `invalid_time` · Enter a positive whole number of minutes. | PASS | Google Sheets stage pending. | NOT RUN |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `false` · `too_long` · A booking can last at most 120 minutes. | PASS | Google Sheets stage pending. | NOT RUN |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `false` · `past_time` · Choose a start time later than now. | PASS | Google Sheets stage pending. | NOT RUN |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `true` · `available` · 13:00–14:00 | PASS | Google Sheets stage pending. | NOT RUN |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | B1 10:00–11:00 and B2 14:00–15:00 · unchanged | PASS | Google Sheets stage pending. | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 0 | |
| Implementation | 1 | |
| Debugging | 1 | |
| Testing | 0 | |

Code-based wall-clock checkpoints recorded during the work, rounded to the nearest whole minute in the table. Initial setup and the pre-build contract checkpoint took 27 seconds together. Initial implementation took 75 seconds after that checkpoint. Debugging and review took 39 seconds, including preparing the clean Chrome retest after the sandbox blocked the initial launch. The initial and final test windows took 24 seconds total, including screenshot inspection. Time spent planning in the preceding chat and writing the report is excluded. A rounded zero represents an interval under 30 seconds.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 0/8 (pending) |
| Unresolved defects (a number) | 0 observed in the code checks run | Pending |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Reviewed DOM writes and tested invalid duration values | ok | | `ui.mjs` uses `textContent`. The Chrome number field sanitized nonnumeric strings, and the validator also rejected raw malformed values in the Node tests. |
| Permissions and public sharing | Verified the test server bind address | ok | | The local server was bound to `127.0.0.1`. |
| Secrets | Reviewed new application source and both screenshots | ok | | The source and captures contain fictional room data and local asset references. |
| Connector access | Reviewed scripts for external requests and storage | n/a | | The app has no connectors or external data sources. |
| Dependency and platform updates (SCA) | Inspected module imports and the build layout | n/a | | No package dependencies or lockfile. Node uses built-in test modules. Chrome, Python, and Node are host tools. |
| Safe manual runtime checks (DAST) | Exercised invalid duration values through the running form using local Chrome automation | ok | | `abc`, `-5`, and `<img src=x onerror=alert(1)>` all returned `invalid_time`. No generated image, dialog, or runtime exception was observed. |

**Only my own builds and my own account were tested:** yes

Only the local code build was tested during this stage. No account was used.

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
