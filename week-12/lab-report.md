# Week 12 — Lab report

**Name:** Malik Bakdaulet

**Group:** 16:00-19:00

**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | new |
| Baseline commit — Part 1, step 5 | `151f9de` |
| Code-based stack (language, framework, test runner) | HTML, CSS, JavaScript, no framework, Node.js v26.13.0 built-in test runner. |
| Low-code builder | Google Sheets, free plan. |
| Assistant (tool) | I used ChatGPT for guidance and Codex for the builds, tests, and report. |
| Its exact model (with its version, or `not displayed`) | ChatGPT: GPT-6.2. Codex: not displayed. |
| Where the code build ran (Bolt.new / my computer / Codespace) | Local macOS computer, Python loopback server, and Chrome. |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `151f9de` |
| The availability function (file and name) | None. Starting from a new project. |
| The booking data the page holds now | None. The baseline application directory is empty. |
| The behaviour I expect, in one sentence | I expected the checker to follow the common contract. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
none: this is a new project with no existing source code or automated tests at the baseline commit.
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

I started with the assignment template and an empty app directory, so there was no working checker to capture.

---
## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to check the availability of a campus room by selecting a start time and duration, so that I can find a suitable time without overlapping existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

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

Node.js run from the implementation stage (verbatim):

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
| `AI_USAGE.md` | Recorded how I used AI | accept | I reviewed the disclosure during the final review. |

I reviewed and approved the changes and decisions shown above.

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`evidence/code-desktop.png` shows T1 at 1280 × 800 in Chrome. `evidence/code-narrow.png` shows T2 at 390 × 844 using Chrome's device emulation. The schedule moves below the form at phone width. Both captures passed a horizontal overflow check.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | [Google Sheets](https://docs.google.com/spreadsheets/d/12R-kdgcSvnDflx0XJMzVE_2877tJg34nrwX_qO6huCQ/edit) |
| Plan (must be a free one: say so) | Free Google Sheets features available with a Google account. The build required no paid add-on, subscription purchase, or Apps Script. |
| Built-in AI used (`no`, or `yes` and for what) | No. I did not use the built-in AI. |
| Export (what is in `lowcode/`) | `smart-campus-google-sheets.xlsx` was exported from the native editor. The connector supplied `formulas.json`, `bookings.csv`, and `test-results.json`. See `lowcode/README.md` for the live sheet and export details. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | `Checker!C6`, an editable time cell with HH:MM display and a format note. |
| Duration control | `Checker!C7`, an editable minute-count cell. The calculation can return feedback for out-of-range input. |
| Room-status control | `Checker!C8`, a native Boolean checkbox with strict validation. |
| Current-time control | `Checker!C9`, an editable reference time, set to 09:00 for T1–T8. |
| Bookings data (where B1 and B2 live) | `Bookings!B2` stores Room A-101. `Bookings!B6:D7` holds B1 and B2. Checks write only to the input range. The bookings tab uses a warning-only protected range. |
| Availability workflow (the rules, in order) | F6:F9 convert times to whole minutes, compute the end and find the first strict overlap. C13 chooses invalid time, past time, too long, blocked, overlap, or available in order. C12 returns the Boolean and C14 provides the message. |
| Expressions or scripts (paste each one) | The seven native formulas below were read from the final sheet. The sheet recalculates after each input edit. |

**`Checker!F6`**

```text
=IFERROR(IF(AND(ISNUMBER(C6),C6>=0,C6<1,ABS(C6*1440-ROUND(C6*1440,0))<0.00000001),ROUND(C6*1440,0),-1),-1)
```

**`Checker!F7`**

```text
=IFERROR(IF(AND(ISNUMBER(C9),C9>=0,C9<1,ABS(C9*1440-ROUND(C9*1440,0))<0.00000001),ROUND(C9*1440,0),-1),-1)
```

**`Checker!F8`**

```text
=IFERROR(IF(AND(ISNUMBER(C7),C7=INT(C7),C7>0),F6+C7,-1),-1)
```

**`Checker!F9`**

```text
=IF(AND(F6<ROUND(Bookings!D6*1440,0),F8>ROUND(Bookings!C6*1440,0)),1,IF(AND(F6<ROUND(Bookings!D7*1440,0),F8>ROUND(Bookings!C7*1440,0)),2,0))
```

**`Checker!C12`**

```text
=C13="available"
```

**`Checker!C13`**

```text
=IF(OR(F6<0,F7<0,F8<0,F8>1440),"invalid_time",IF(F6<=F7,"past_time",IF(C7>120,"too_long",IF(C8=TRUE,"room_blocked",IF(F9>0,"overlap","available")))))
```

**`Checker!C14`**

```text
=SWITCH(C13,"invalid_time",IF(OR(F6<0,F7<0),"Enter a valid start time and current time (HH:MM).",IF(F8<0,"Enter a positive whole number of minutes.","Choose a time and duration that end by 24:00.")),"past_time","Choose a start time later than now.","too_long","A booking can last at most 120 minutes.","room_blocked",Bookings!B2&" is blocked.","overlap","Overlaps booking "&INDEX(Bookings!B6:B7,F9)&" ("&TEXT(INDEX(Bookings!C6:C7,F9),"hh:mm")&"–"&TEXT(INDEX(Bookings!D6:D7,F9),"hh:mm")&").","available",Bookings!B2&" is available "&TEXT(C6,"hh:mm")&"–"&IF(F8=1440,"24:00",TEXT(F8/1440,"hh:mm"))&".")
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| None of SC1–SC6 was blocked in the tested checker. | The sheet met the common contract in T1–T8. The form is a worksheet input region and requires edit access to the input cells. A time is entered in a time-formatted cell. The warning-only booking range alerts editors before manual edits. |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

The form and formulas ran in native Google Sheets. All results were produced by the live build. `evidence/lowcode-form.jpg` shows T1 with all four inputs and three outputs. `evidence/lowcode-bookings.jpg` shows B1 and B2 after the test run. `evidence/lowcode-invalid-input.jpg` shows the browser response to the HTML-like duration string. The images are cropped to the worksheet so the account controls are outside the evidence.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `true` · `available` · 11:30–12:30 | PASS | `true` · `available` · Room A-101 is available 11:30–12:30. | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `false` · `overlap` · B1 10:00–11:00 | PASS | `false` · `overlap` · Overlaps booking B1 (10:00–11:00). | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `false` · `room_blocked` · Room A-101 is blocked. | PASS | `false` · `room_blocked` · Room A-101 is blocked. | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `false` · `invalid_time` · Enter a positive whole number of minutes. | PASS | `false` · `invalid_time` · Enter a positive whole number of minutes. | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `false` · `too_long` · A booking can last at most 120 minutes. | PASS | `false` · `too_long` · A booking can last at most 120 minutes. | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `false` · `past_time` · Choose a start time later than now. | PASS | `false` · `past_time` · Choose a start time later than now. | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `true` · `available` · 13:00–14:00 | PASS | `true` · `available` · Room A-101 is available 13:00–14:00. | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | B1 10:00–11:00 and B2 14:00–15:00 · unchanged | PASS | B1 10:00–11:00 and B2 14:00–15:00 · unchanged before and after T1–T7 | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 0 | 1 |
| Implementation | 1 | 1 |
| Debugging | 1 | 0 |
| Testing | 0 | 1 |

Code-based wall-clock checkpoints recorded during the work, rounded to the nearest whole minute in the table. Initial setup and the pre-build contract checkpoint took 27 seconds together. Initial implementation took 75 seconds after that checkpoint. Debugging and review took 39 seconds, including preparing the clean Chrome retest after the sandbox blocked the initial launch. The initial and final test windows took 24 seconds total, including screenshot inspection. Time spent planning in the preceding chat and writing the report is excluded. A rounded zero represents an interval under 30 seconds.

Low-code wall-clock checkpoints recorded during the work: 65 seconds for setup, including integration access and tool preparation, 45 seconds for workbook authoring, import, and initial native configuration, 27 seconds for repairing the locale-related formula parse errors and verifying the repair, and 36.748 seconds for the live T1–T8 sequence and default input restoration. The table uses the nearest whole minute. Screenshot access, export, and report writing are outside the timed functional testing window. The code suite’s 67.124667 ms is Node’s runner duration from the implementation-stage run. The 36.748-second Sheets measurement includes connector requests, server recalculation, both booking reads, and input restoration. These durations measure different scopes and do not establish which runtime is faster.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | I can review the Git diff and rerun the Node and browser checks. | I can review the cell formulas and input rules, compare the exported formulas, and rerun the same cases in the live sheet. |
| How it is exported | Git checkout or archive contains the HTML, CSS, JavaScript, and Node tests. | A browser export produced XLSX. Connector readback supplied formula JSON and bookings CSV. |
| How it is version-controlled | Git tracks source, tests, and screenshots together. | The live sheet has a Drive version history. Git tracks exported snapshots, which must be refreshed after native edits. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed 8/8. The measured implementation and repair intervals totalled 114 seconds for code and 72 seconds for Sheets. Adding the separately rounded phase entries required by the matrix gives 2 and 1 minutes. | measured |
| The form-style sheet feels easy to adjust for a small demo. I would expect reviewing the same rules across cells to become harder as the workflow grows. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Checked malformed durations and how each build displays feedback. | ok | ok | Code uses `textContent` in `app/ui.mjs`. Its number control sanitizes nonnumeric input, and the Node tests also exercise raw malformed values. Sheets displayed the HTML-like input as literal text and returned FALSE, `invalid_time`, and a whole-minute message. |
| Permissions and public sharing | Checked the server bind address and the sheet’s Drive permission metadata. | ok | ok | Code was served on `127.0.0.1` during testing. Drive reported `shared: false` with one owner permission and no public or link grant. The warning on the booking range is guidance for an editor, not access control. |
| Secrets | Inspected app source, captured evidence, and the XLSX XML archive. | ok | ok | App resources are local and the examples use fictional data. Screenshots exclude account controls. The XLSX contains no core author metadata or Gmail address in its XML. No credentials were required in app source or sheet formulas. |
| Connector access | Read the scripts and all seven sheet formulas and inspected the export for external links. | n/a | n/a | The app has no external data connectors. Sheet formulas reference only local cells and the Bookings tab. The authorized Drive connector was used for build and test automation under the connected owner account. It is not a runtime dependency of the sheet. |
| Dependency and platform updates (SCA) | Checked imports, manifests, and the exported workbook structure. | n/a | n/a | The code uses browser APIs and Node built-ins, with no npm or pip application packages, so package SCA has no manifest to audit. The local operator updates Chrome, Node, and Python. Google manages the hosted Sheets runtime, and there are no Apps Script or add-on dependencies to audit. |
| Safe manual runtime checks (DAST) | Submitted `abc`, `-5`, and `<img src=x onerror=alert(1)>` to the two practice builds. | ok | ok | Local Chrome automation submitted all three inputs and saw `invalid_time` with no inserted image, dialog or runtime exception. The three Sheets checks were repeated in the browser and returned FALSE and `invalid_time`, with no dialog observed. See `evidence/lowcode-invalid-input.jpg`. Restoring 60 minutes returned `available`. |

**Only my own builds and my own account were tested:** yes

I reviewed the security findings. Codex ran the checks on my local app and the practice workbook through its authorized account.

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6 and `lowcode/test-results.json`. T8 verified the two fixed booking rows. |
| Build and repair time | 2 min | 1 min | Sum of the rounded phase entries in §7.1. Raw measured subtotals were 114 and 72 seconds, respectively. |
| Customization | Separate layout, browser controls, validation and decision modules. | Configurable cell formatting and checkbox, with formula-driven feedback. | `app/` sources and the live workbook formula and layout captures. |
| Security controls | Loopback scope in the test launch, restrictive CSP and plain-text output. | Private owner-only sharing at review time, literal input rendering, and a warning-only booking range. | §8, `app/index.html`, `app/ui.mjs`, and the invalid input screenshot. |
| Versioning / portability | Git tracks source and automated tests. Runs on a local static server. | Git holds the XLSX and text snapshots. Formulas were preserved in the export, while native permissions and checkbox behavior must be verified again after migration. | §7.3 and spot checks of all seven formulas and two booking rows in the XLSX. |
| Ongoing cost | No paid dependencies or hosting used for the local build. | No paid Sheets feature or add-on was used. | Build configuration and §5.1. Ongoing maintenance hours and future service pricing were outside the measurement. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

I used the contract in §3, the results in §6, the times in §7, and the security checks in §8 as context.

The answer, unedited:

```text
Both implementations passed T1–T8, and the two booking rows remained unchanged. That supports equal correctness on the shared contract cases. Systematically testing additional boundary cases on both builds would be needed to support a broader equivalence claim.

The code separates input validation, booking decisions, and presentation into files and stores the tests in Git. The Sheets build concentrates its logic in seven formulas and offers a compact editable interface. The Sheets implementation and repair phase was shorter in this run: 72 seconds versus 114 seconds from wall-clock checkpoints. That single observation does not establish total lifecycle cost or maintenance effort. Time the same later rule change, including review and retesting, on both builds to test that assumption.

The XLSX export retains seven formulas and the two booking rows. Full portability is unverified. Import the export in the intended destination and rerun T1–T8, inspect the checkbox, and check the permissions before claiming parity. Neither build used paid features for this lab. Future hosting charges or paid feature requirements would need evidence from an actual deployment or billing record.

The permission check showed the Sheets workbook was private at review time, and the browser rendered the HTML-like input as literal text. The local code build used text output, a content policy, and a loopback test server. The tests do not establish production security. Verify sharing again using a signed-out session if access changes, and check network exposure and response policies if the code is deployed. The warning-only booking range does not enforce an editor boundary. Verify that boundary with a non-owner editor if the workbook is ever shared.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

I reviewed the evidence and approved the labels Codex proposed.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds passed T1–T8 and left B1 and B2 unchanged. | I reviewed the results in §6 and the T8 snapshots in `lowcode/test-results.json`. Both Sheets snapshots show the same two booking rows. | confirmed |
| Sheets took 72 seconds versus 114 seconds for implementation plus repair in this run. | I reviewed the times in §7.1. Code took 75 + 39 seconds, and Sheets took 45 + 27 seconds. | confirmed |
| The XLSX export retains seven formulas and two booking rows. | I reviewed the export check against `lowcode/formulas.json` and `lowcode/bookings.csv`. A separate native reimport and T1–T8 rerun would be needed to verify migration. | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

I recommend the code-based checker for this feature if the team expects to maintain or redistribute it. Both builds passed 8/8, and Sheets required 72 seconds of measured implementation and repair compared with 114 seconds for code. The extra time bought a source tree where the behavior, automated tests, and changes can be reviewed together. Both builds returned clear feedback for all three invalid input checks. The Sheets export preserved formulas and bookings, while equivalent permissions and control behavior after a migration still need a separate demonstration.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | The frozen new-project baseline contained no runnable checker, so there is no authentic baseline page screenshot. |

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

I reviewed the shared requirements and approved the plan to commit the contract before building either version. Codex wrote the JavaScript and the Google Sheets formulas and helped me write this reflection. I compared the recorded results. Both builds passed 8/8 test cases, and T8 showed that the bookings stayed unchanged. Google Sheets was faster to build because it already had editable cells, a checkbox, and formulas. I would choose the code-based version for future changes because I can rerun automated tests, review changes in Git, and update the booking rules separately from the interface. I also learned that low-code does not automatically make an app secure. The comparison taught me that a faster build can still take more effort to test and maintain later.
