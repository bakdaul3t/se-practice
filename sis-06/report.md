# SIS #06 — Report

**Name:** Malik Bakdaulet
**Group:** 16:00-19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Inventory Stock Checker — checks product availability in a fictional inventory. |
| The feature (one line) | Check whether the requested quantity of a product is available. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3.12.8, standard library |
| Low-code platform and plan | Google Sheets, free plan |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6.2 |
| Environment (OS, browser, editor, runtime versions) | macOS, Google Chrome, PyCharm, Python 3.12.8 |
---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->The Inventory Stock Checker is a small application designed for employees of a fictional stationery store. Employees need to check whether a requested quantity of a product is available before confirming a customer request. Checking inventory manually can take time and may lead to mistakes, especially when the requested quantity is greater than the available stock.

The main feature allows a user to enter a product ID and a requested quantity. The application validates both inputs, searches the inventory and returns a clear availability status. If the available stock is sufficient, the application returns AVAILABLE. Otherwise, it returns INSUFFICIENT_STOCK. Invalid inputs, unknown products and corrupted inventory data produce separate error messages.

The application uses four fictional products with predefined stock quantities. The same inventory data, validation rules, business logic and output messages will be used in both the Python and Google Sheets implementations. Repeated requests must return consistent results without modifying the inventory.

The project scope includes input validation, product lookup, stock comparison and error handling. It does not include payments, customer records, authentication, inventory updates, external APIs or database integration. The purpose of the project is to compare code-based and low-code development using the same functional requirements, test cases and security considerations.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A known product with sufficient stock returns AVAILABLE. | normal | Request 3 units of P001. |
| AC2 | A request exceeding available stock returns INSUFFICIENT_STOCK. | normal | Request 11 units of P001. |
| AC3 | A quantity equal to available stock returns AVAILABLE. | normal | Request 10 units of P001. |
| AC4 | Empty IDs or quantities outside the integer range 1–100 return INVALID_INPUT. | invalid input | Submit an empty ID or quantity 0. |
| AC5 | An unknown product ID returns PRODUCT_NOT_FOUND. | failure | Request product P999. |
| AC6 | Invalid stock data returns SYSTEM_ERROR instead of an incorrect availability result. | failure | Set P001 stock to -1 and request 3 units. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Product ID: case-sensitive text matching P followed by three ASCII digits. Quantity: integer from 1 to 100 inclusive. |
| Outputs | AVAILABLE, INSUFFICIENT_STOCK, INVALID_INPUT, PRODUCT_NOT_FOUND, SYSTEM_ERROR. |
| Rules | Validate inputs first. Find the product by its exact ID. Stock must be a non-negative integer. Return AVAILABLE if stock is greater than or equal to the requested quantity; otherwise return INSUFFICIENT_STOCK. Repeated requests must not change inventory data. |
| Error feedback | Invalid input returns INVALID_INPUT. Unknown product returns PRODUCT_NOT_FOUND. Invalid stock data returns SYSTEM_ERROR. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | P001, quantity 3 | AVAILABLE |
| 2 | P001, quantity 11 | INSUFFICIENT_STOCK |
| 3 | P001, quantity 0 | INVALID_INPUT |
| 4 | P999, quantity 2 | PRODUCT_NOT_FOUND |
| 5 | P001, quantity 3, stock corrupted to -1 | SYSTEM_ERROR |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | validation.py | Validates product ID format, quantity type and allowed range. |
| Core logic | logic.py | Checks product existence, stock validity and availability. |
| User-facing output | main.py | Receives user input and displays the result. |
| Inventory data | inventory.py | Stores fictional product IDs and stock quantities. |
### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python3 main.py
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->- `evidence/code-available.png` — demonstrates a successful
  request for 3 units of product P001, returning AVAILABLE.

- `evidence/code-insufficient.png` — demonstrates a request
  for 11 units of product P001, returning INSUFFICIENT_STOCK.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked ChatGPT for step-by-step guidance to complete SIS 06 in PyCharm. | To understand the assignment and development process. |
| 2 | prompt | Continued the guided implementation after committing the requirements and test cases. | To develop the Python version according to the feature contract. |
| 3 | decision | Accepted the proposed Python standard library implementation. | To avoid unnecessary dependencies and simplify execution. |
| 4 | decision | Accepted the separation of validation, logic, inventory data and output. | To improve maintainability and testing. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | Free personal Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | inventory-stock-checker.xlsx |
### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | B3 contains the product ID and B4 contains the requested quantity. |
| Rules | The formula validates the product ID format, quantity range, product existence and stock validity. |
| Outputs | B5 displays one of the five defined result statuses. |
| Sample data | A7:C10 contains four fictional products with predefined stock quantities. |
| Expressions | IF, IFERROR, AND, REGEXMATCH, ISNUMBER, INT, COUNTIF, LET and VLOOKUP. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Formula syntax depends on regional settings. | Use the appropriate argument separator for the spreadsheet locale. |
| Complex formulas are harder to maintain than separate Python modules. | Use named cell locations and document the formula logic. |
| Spreadsheet users can accidentally modify inventory data or formulas. | Highlight input cells and document which cells should be edited. |
| Exported formulas may behave differently in Excel. | Use Google Sheets as the primary execution environment. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->No simulated or mocked functionality is used. All result
statuses are calculated using Google Sheets formulas.
Compatibility of the exported XLSX file with Microsoft
Excel has not been verified.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | P001, quantity 3 | AVAILABLE | Pending implementation | NOT RUN | Pending implementation | NOT RUN |
| T2 | normal | P001, quantity 11 | INSUFFICIENT_STOCK | Pending implementation | NOT RUN | Pending implementation | NOT RUN |
| T3 | boundary | P001, quantity 10 | AVAILABLE | Pending implementation | NOT RUN | Pending implementation | NOT RUN |
| T4 | boundary | P004, quantity 1 | INSUFFICIENT_STOCK | Pending implementation | NOT RUN | Pending implementation | NOT RUN |
| T5 | invalid | P001, quantity 0 | INVALID_INPUT | Pending implementation | NOT RUN | Pending implementation | NOT RUN |
| T6 | repeated | P002, quantity 5, twice | AVAILABLE both times; stock remains 25 | Pending implementation | NOT RUN | Pending implementation | NOT RUN |
| T7 | error | P999, quantity 2 | PRODUCT_NOT_FOUND | Pending implementation | NOT RUN | Pending implementation | NOT RUN |
| T8 | error | P001, quantity 3, stock temporarily set to -1 | SYSTEM_ERROR | Pending implementation | NOT RUN | Pending implementation | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
