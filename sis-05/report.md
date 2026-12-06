# SIS #05 — Report

**Name:** Malik Bakdaulet

**Group:** 16:00-19:00

**Date:** 2026-12-07

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Expense Calculator — calculates total expenses, remaining budget and average expenses. |
| Language and stack | Python 3, standard library, unittest. |
| Where it comes from (my own / Smart Campus / other: say what) | A new educational project created with ChatGPT assistance for SIS 05. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `369fbf3` |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6.2 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My MacBook, macOS, PyCharm terminal. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/expense.py`, main() |
| Modules | `project/expense.py` — expense calculation functions and console output. |
| Dependencies (and where they are declared) | Python standard library only. No third-party dependencies. |
| Tests | `project/test_expense.py` — three automated unit tests. |
| Build / run scripts | Run directly using `python3 -B expense.py`. No separate build script. |

### 2.2 Commands

All commands were executed from `sis-05/project/`.

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python3 -B -m unittest -v` | test | yes | pass | All three tests passed. |
| `python3 -B expense.py` | run | yes | pass | Correct output for the sample data. |
| `python3 -B -c "import ast; from pathlib import Path; [ast.parse(p.read_text()) for p in Path('.').glob('*.py')]; print('Syntax check passed')"` | build | yes | pass | Syntax validation only, not a full build. |
| Dedicated linter | lint | no | missing | No linter is configured. |
| Dedicated type checker | type | no | missing | No type checker is configured. |

### 2.3 Baseline output

```text
test_average_expense (test_expense.TestExpenseCalculator.test_average_expense) ... ok
test_remaining_budget (test_expense.TestExpenseCalculator.test_remaining_budget) ... ok
test_total_expenses (test_expense.TestExpenseCalculator.test_total_expenses) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
```

Application output:

```text
Expense Calculator
Budget: 100000 KZT
Total expenses: 35000 KZT
Remaining budget: 65000 KZT
Average expense: 11666.67 KZT
```

Syntax check output:

```text
Syntax check passed
```

### 2.4 Weaknesses and missing checks

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Average calculation has no empty-list protection. | `project/expense.py`, lines 9–10. | fact |
| 2 | Expense values are not validated before calculation. | `project/expense.py`, lines 1–6. | fact |
| 3 | Unit tests cover normal inputs but not edge cases. | `project/test_expense.py`, lines 12–19. | fact |
| 4 | Sample budget and expenses are hardcoded. | `project/expense.py`, lines 14–15. | fact |
| 5 | No dedicated linter or type checker is configured in the project. | Baseline project directory listing. | fact |

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Total expenses are calculated correctly for valid inputs. | `test_total_expenses` |
| AC2 | Remaining budget equals the budget minus total expenses. | `test_remaining_budget` |
| AC3 | Average expense is calculated correctly for a non-empty list of valid expenses. | `test_average_expense` |
| AC4 | The application runs successfully with the original sample data. | `python3 -B expense.py` |
| AC5 | All Python source files have valid syntax. | Python AST syntax validation. |

---
## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created with ChatGPT assistance. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it |

The assistant does not have automatic access to my local repository. The relevant instructions are provided manually in the ChatGPT conversation.

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | Purpose |
| Architecture | Architecture |
| Setup | Setup |
| Safe commands | Safe Commands |
| Coding conventions | Coding Conventions |
| Test expectations | Test Expectations |
| Forbidden actions | Forbidden Actions |

The instructions prohibit committing secrets, deploying to production, executing destructive commands and changing dependencies without human review.

---
## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

In `project/expense.py`, lines 13–21, the `main()` function combines sample data, calculation calls and console output. This may make future changes more difficult if the application needs to support different input sources or output formats.

However, the calculation functions are already separated and can be tested independently.

### 4.2 The pattern I evaluated

I evaluated the Strategy design pattern. This pattern allows different algorithms to be selected without changing the main application logic.

It could be useful if the Expense Calculator needed multiple interchangeable algorithms for calculating expenses. However, the current application uses simple and fixed calculation rules.

### 4.3 My decision, before and after

**Decision:** not warranted

The Strategy pattern is not necessary for this project because the calculation functions are already small, independent and easy to maintain. There are no interchangeable algorithms that require a Strategy implementation.

Introducing additional classes or interfaces would increase complexity without providing a clear benefit.

**Before:**

```text
expense.py
├── total_expenses()
├── remaining_budget()
├── average_expense()
└── main()
```

**After:**

```text
expense.py
├── total_expenses()
├── remaining_budget()
├── average_expense()
└── main()
```

The original structure remains unchanged. No source code refactoring was performed.

### 4.4 The acceptance criteria still hold

After the pattern decision, I repeated the same checks to verify that all acceptance criteria remained satisfied.

**Unit test output:**

```text
test_average_expense (test_expense.TestExpenseCalculator.test_average_expense) ... ok
test_remaining_budget (test_expense.TestExpenseCalculator.test_remaining_budget) ... ok
test_total_expenses (test_expense.TestExpenseCalculator.test_total_expenses) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
```

**Application output:**

```text
Expense Calculator
Budget: 100000 KZT
Total expenses: 35000 KZT
Remaining budget: 65000 KZT
Average expense: 11666.67 KZT
```

**Syntax check output:**

```text
Syntax check passed
```

| Acceptance criterion | Result |
| --- | --- |
| AC1 — Correct total expenses | PASS |
| AC2 — Correct remaining budget | PASS |
| AC3 — Correct average expense | PASS |
| AC4 — Successful application execution | PASS |
| AC5 — Valid Python syntax | PASS |

All five acceptance criteria are satisfied. The original application behaviour remains unchanged. No refactoring was performed because the Strategy pattern was not warranted.

---
## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
