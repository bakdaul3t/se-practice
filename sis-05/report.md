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

<!-- Write below this line -->I used ChatGPT in a read-only advisory role. The assistant had no direct access to my local repository in PyCharm and was explicitly instructed not to modify any files or implement fixes.

I provided the contents of expense.py, test_expense.py and AGENTS.md, together with the baseline test results and project context.

All proposed findings will be independently investigated before being classified as confirmed, plausible or unsupported.

What you sent, exactly:

```text
Perform a read-only risk review of my Expense Calculator Python project using the expense.py, test_expense.py and AGENTS.md contents previously provided in this conversation.

Follow the instructions in AGENTS.md.

Do not modify any files, implement fixes, install dependencies or execute destructive commands.

Identify at least five potential risks across at least three categories: correctness, maintainability, security, dependency, or agent operations.

For each finding, provide:

- Risk ID
- Category
- File path and line numbers, where applicable
- Description of the risk
- Potential consequences
- Suggested verification method

Distinguish observed facts from assumptions. Do not claim that any tests or verification commands have been executed by you.

I will independently verify each finding before assigning its final status and risk score.
```

The answer, pasted unedited:

```text
Read-only AI Risk Review — Expense Calculator
Review scope and limitations
The review is based on the previously provided contents of expense.py, test_expense.py, AGENTS.md, and the reported baseline test results.
- Review mode: Read-only.
- Baseline commit: 369fbf3.
- Current commit: c429795.
- Assistant: ChatGPT (GPT-6.2).
- Files modified: None.
- Commands executed by the assistant: None.
- Dependencies installed: None.
The following findings are proposed risks based on static code inspection. Their final verification status and severity must be determined by the project owner.
R1 — Division by zero for empty expenses
Category: Correctness
Location: project/expense.py, lines 9–10.

Observed evidence:
def average_expense(expenses):    return total_expenses(expenses) / len(expenses)



Risk: The function does not check whether the expense list is empty.

Potential consequences: An empty expense list would cause a ZeroDivisionError, preventing the application from completing the calculation.

Suggested verification:
python3 -B -c "from expense import average_expense; print(average_expense([]))"


Expected behaviour of the current implementation: ZeroDivisionError.

Evidence type: Observed code weakness; runtime behaviour requires independent verification.
R2 — Negative expense values are accepted
Category: Correctness
Location: project/expense.py, lines 1–6.

Observed evidence:
def total_expenses(expenses):    return sum(expenses)def remaining_budget(budget, expenses):    return budget - total_expenses(expenses)



Risk: The calculation functions accept negative expense values without validation.

Potential consequences: Negative expenses may incorrectly increase the remaining budget and produce misleading financial calculations if refunds are not supported by the application.

Suggested verification:
python3 -B -c "from expense import remaining_budget; print(remaining_budget(1000, [-500]))"


Expected behaviour of the current implementation: 1500.

Evidence type: The absence of validation is an observed fact. The assumption that negative expenses are invalid must be confirmed by the project owner.
R3 — Insufficient edge-case test coverage
Category: Maintainability
Location: project/test_expense.py, lines 12–19.

Observed evidence: The three existing unit tests use ordinary positive numeric values.

Risk: The test suite does not cover important edge cases, including:
- Empty expense lists.
- Negative expense values.
- Invalid input types.
- Expenses exceeding the available budget.
Potential consequences: Future changes could introduce calculation errors without being detected by the existing test suite.

Suggested verification:
python3 -B -m unittest -v


Manually inspect test_expense.py to identify which input scenarios are covered.

Evidence type: Observed fact based on the provided test source code.
R4 — Hardcoded application data
Category: Maintainability
Location: project/expense.py, lines 13–21.

Observed evidence:
def main():    budget = 100000    expenses = [15000, 8000, 12000]



Risk: The application entry point uses hardcoded sample data rather than accepting configurable inputs.

Potential consequences: Changing the sample budget or expense values requires modifying the source code. This may reduce flexibility if the application grows beyond its current educational purpose.

Suggested verification:
python3 -B expense.py


Inspect the main() function to determine whether alternative input methods are available.

Evidence type: Hardcoded data is an observed fact. Its impact on future requirements is an assumption.
R5 — Missing automated quality checks
Category: Agent operations
Location: missing: automated linting and type-checking configuration.

Observed evidence: The provided AGENTS.md states that no dedicated linter or build system is configured. The reported baseline checks include unit tests and Python syntax validation.

Risk: A coding agent may introduce style violations, type-related problems or maintainability issues that are not detected by the current automated checks.

Potential consequences: Code quality may gradually decrease even when existing unit tests continue to pass.

Suggested verification:
ls -la


Inspect the project directory for linting and type-checking configuration files, and review the commands documented in AGENTS.md.

Evidence type: Supported by the provided documentation. The absence of additional configuration must be independently verified.
R6 — Agent restrictions are not technically enforced
Category: Agent operations
Location: project/AGENTS.md, Forbidden Actions section.

Observed evidence: The file defines four forbidden actions, including production deployments, destructive commands, secret exposure and unreviewed dependency changes.

Risk: Markdown instructions describe restrictions but do not independently enforce filesystem permissions, command execution restrictions or approval requirements.

Potential consequences: A future coding agent with unrestricted repository access could perform prohibited actions despite the documented instructions.

Suggested verification: Inspect the intended coding agent's permissions, sandbox configuration, command approval settings and available tools. Do not execute prohibited commands to test this finding.

Evidence type: The presence of written restrictions is an observed fact. The absence of technical enforcement is an assumption requiring verification.
Summary of proposed findings
Risk ID	Category	Finding
R1	Correctness	Division by zero
R2	Correctness	Negative expense validation
R3	Maintainability	Insufficient edge-case tests
R4	Maintainability	Hardcoded application data
R5	Agent operations	Missing automated quality checks
R6	Agent operations	Potentially unenforced agent restrictions

Total findings: 6
Categories covered: 3
Preliminary recommendation
R1 and R2 should receive priority during independent verification because they directly affect calculation correctness. However, R2 should only be treated as a confirmed defect if the project owner establishes that expenses must be non-negative.

No final verification statuses, likelihood scores or impact scores have been assigned. These decisions remain the responsibility of the project owner.

This review was completed without modifying files, executing commands, installing dependencies or implementing fixes.
```

### 5.2 The findings, investigated

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Division by zero for empty expenses | correctness | Ran test_R1_empty_expenses and inspected expense.py, lines 9–10. | confirmed | ZeroDivisionError: division by zero |
| 2 | Negative expense values are accepted | correctness | Called remaining_budget(1000, [-500]) | confirmed | Returned 1500. Negative expenses are invalid under the project's defined rules. |
| 3 | Insufficient edge-case test coverage | maintainability | Ran unittest and inspected test_expense.py | confirmed | All three tests passed, but none covered empty lists or negative expenses. |
| 4 | Hardcoded application data | maintainability | Inspected expense.py, lines 13–21 | plausible | Sample data is hardcoded, but configurable input is not a current requirement. |
| 5 | Missing automated quality checks | agent operations | Ran ls -la and inspected AGENTS.md | confirmed | No dedicated linting or type-checking configuration was found in the project directory. |
| 6 | Agent restrictions are not technically enforced | agent operations | Inspected the Forbidden Actions section of AGENTS.md | plausible | Restrictions are documented, but a future background agent's technical permissions have not been configured or verified. |

---

## 6. Task 5 — risk register

### 6.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Empty list → division by zero → calculation fails | project/expense.py | Lines 9–10; ZeroDivisionError | confirmed | 3 | 3 | 9 | Handle empty expense lists | Developer | Regression test for an empty list |
| R2 | correctness | Missing validation → negative expense accepted → incorrect remaining budget | project/expense.py | remaining_budget(1000, [-500]) returned 1500 | confirmed | 3 | 2 | 6 | Reject negative expenses | Developer | Regression test expecting ValueError |
| R3 | maintainability | Limited tests → edge-case bugs remain undetected → regressions | project/test_expense.py | Only three normal-case tests exist | confirmed | 2 | 2 | 4 | Add regression tests | Developer | Inspect and run expanded test suite |
| R4 | maintainability | Hardcoded data → manual source changes → reduced flexibility | project/expense.py | Lines 14–15 | plausible | 2 | 1 | 2 | Consider configurable input if required | Developer | Review future requirements |
| R5 | agent operations | Missing quality checks → style or type issues remain undetected → reduced maintainability | missing: lint and type checks | Directory listing and AGENTS.md | confirmed | 2 | 1 | 2 | Consider automated quality checks | Developer | Review quality-check configuration |
| R6 | agent operations | Unverified agent permissions → prohibited action may occur → unintended repository changes | project/AGENTS.md | Written restrictions exist; technical enforcement has not been verified | plausible | 2 | 2 | 4 | Require restricted permissions and human approval | Developer | Review agent permissions before activation |

The likelihood and impact values are qualitative estimates based on the current project scope and available evidence, not measured incident frequencies.

### 6.2 The top two for action

1. **R1 — Division by zero (Score: 9).** An empty expense list is a realistic boundary case. The current average calculation raises ZeroDivisionError, preventing the calculation from completing. Likelihood is rated 3 because empty expense lists can occur naturally. Impact is rated 3 because the calculation fails completely.

2. **R2 — Negative expense values (Score: 6).** The verification command returned 1500 for a budget of 1000 and an expense of -500. Under the project's rules, expenses cannot be negative. Likelihood is rated 3 because the functions do not validate such inputs. Impact is rated 2 because the application continues running but returns a misleading financial result.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `python3 -B -m unittest -v` successfully runs all three baseline tests. |
| 1b | Lint or type check | no | No dedicated linter or type checker is configured. AST validation checks syntax only. |
| 1c | Build or run from a clean copy | yes | `python3 -B expense.py` runs successfully using only the Python standard library. |
| 1d | Pinned dependencies | yes | The project has no third-party dependencies. |
| 2a | README accurate | no | No project-specific README.md exists inside project/. |
| 2b | Reproducible setup | no | Setup instructions exist in AGENTS.md, but there is no project-specific README.md. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | project/AGENTS.md contains all seven required topics and four forbidden actions. |
| 3a | CI | no | No project-specific continuous integration configuration was found. |
| 3b | Logging an agent can read | yes | The application, unittest and Python runtime provide readable console output and error messages. |
| 3c | Security safeguards | no | Input validation is incomplete, and no automated security checks are configured. |
| 3d | Review gate before merge | no | AGENTS.md requires review before committing, but does not explicitly require human approval before merging. |

### 7.2 The level and the missing evidence

**Level:** 0

- Level 1: 3/4 = 75%.
- Level 2: 1/3 = 33.3%.
- Level 3: 1/4 = 25%.

The project does not reach Level 1 because its result is below the required 80%. Higher levels cannot be reached without satisfying all previous levels.

**Missing evidence for the next level:**

- Row 1b: A configured linter or type checker with a documented command and successful execution output.

The project is runnable and testable, but it is not yet fully prepared for autonomous coding-agent operations.
A project README.md was added after the initial readiness audit to improve documentation. The readiness level remains 0 because no dedicated linter or type checker is configured.
---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I added an empty-list check to the average_expense() function. The function now returns 0 when the expense list is empty instead of raising ZeroDivisionError.

I accepted the assistant's proposed minimal fix. No additional classes, dependencies or architectural changes were necessary.

The test that fails before the fix (or why a test is not feasible):

```text
test_R1_empty_expenses (test_expense.TestExpenseCalculator.test_R1_empty_expenses) ... ERROR

======================================================================
ERROR: test_R1_empty_expenses (test_expense.TestExpenseCalculator.test_R1_empty_expenses)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "project/test_expense.py", line 22, in test_R1_empty_expenses
    self.assertEqual(average_expense([]), 0)
  File "project/expense.py", line 10, in average_expense
    return total_expenses(expenses) / len(expenses)
ZeroDivisionError: division by zero
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/expense.py b/sis-05/project/expense.py
index d9076e0..aa23b50 100644
--- a/sis-05/project/expense.py
+++ b/sis-05/project/expense.py
@@ -7,6 +7,8 @@ def remaining_budget(budget, expenses):


 def average_expense(expenses):
+    if not expenses:
+        return 0
     return total_expenses(expenses) / len(expenses)


```

After the mitigation, the individual regression test passed. The failure output above is an excerpt from the actual test run, with personal directory paths removed.

The full test evidence is available in `evidence/before_fixes.txt`.

**Commit:** `f0bacb3`

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I added negative expense validation to total_expenses(). The function now raises ValueError when a negative expense is provided.

Validation was placed in a shared calculation function so that remaining_budget() and average_expense() also benefit from it. No duplicate validation or external dependencies were introduced.

The test that fails before the fix (or why a test is not feasible):

```text
test_R2_negative_expenses (test_expense.TestExpenseCalculator.test_R2_negative_expenses) ... FAIL

======================================================================
FAIL: test_R2_negative_expenses (test_expense.TestExpenseCalculator.test_R2_negative_expenses)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "project/test_expense.py", line 25, in test_R2_negative_expenses
    with self.assertRaises(ValueError):
AssertionError: ValueError not raised
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/expense.py b/sis-05/project/expense.py
index aa23b50..3389329 100644
--- a/sis-05/project/expense.py
+++ b/sis-05/project/expense.py
@@ -1,4 +1,6 @@
 def total_expenses(expenses):
+    if any(expense < 0 for expense in expenses):
+        raise ValueError("Expenses cannot be negative")
     return sum(expenses)


```

After the mitigation, all five unit tests passed successfully. The failure output above is an excerpt from the actual test run, with personal directory paths removed.

The full test evidence is available in `evidence/before_fixes.txt` and `evidence/after_fixes.txt`.

**Commit:** `18e7154`

### 8.3 The final checks

The real output of the final test run:

```text
test_R1_empty_expenses (test_expense.TestExpenseCalculator.test_R1_empty_expenses) ... ok
test_R2_negative_expenses (test_expense.TestExpenseCalculator.test_R2_negative_expenses) ... ok
test_average_expense (test_expense.TestExpenseCalculator.test_average_expense) ... ok
test_remaining_budget (test_expense.TestExpenseCalculator.test_remaining_budget) ... ok
test_total_expenses (test_expense.TestExpenseCalculator.test_total_expenses) ... ok

----------------------------------------------------------------------
Ran 5 tests in 0.000s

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
All original calculation behaviours were preserved.

Additional evidence:

- `evidence/before_fixes.txt`
- `evidence/after_fixes.txt`

Tests and checks I did not run, and why:

- Dedicated linting: no linter is configured.
- Static type checking: no type checker is configured.
- Performance testing: not required for the current small application.
- Security scanning: no security scanning tool is configured.
- Full build: the Python application does not require a separate build process.

Personal directory paths in the evidence file were replaced with relative paths for privacy. Test results remain unchanged.
### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 3 | 9 | 1 | 3 | 3 | test_R1_empty_expenses passed after the fix. |
| R2 | 3 | 2 | 6 | 1 | 2 | 2 | test_R2_negative_expenses passed after the fix. |

The likelihood of both risks has decreased because the identified defects have been addressed and covered by regression tests. The potential impact remains unchanged if either defect is reintroduced.

**Remaining limitations and trade-offs:**

- R3: Additional edge-case tests are still needed.
- R4: The application continues to use hardcoded sample data.
- R5: Automated linting and type checking are not configured.
- R6: Technical restrictions for a future background agent have not been verified.
- Negative expenses are rejected, but comprehensive input-type validation has not been implemented.
- Returning zero for an empty expense list is a project-specific design decision.

The two mitigations improved correctness without introducing additional dependencies or unnecessary architectural complexity.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Improve edge-case test coverage without changing existing calculation behaviour. |
| Isolation (branch or worktree) | Create a separate branch named agent/expense-tests. Do not work directly on main. |
| Allowed files | project/test_expense.py only. |
| Commands | Read files, inspect Git diffs, run python3 -B -m unittest -v and perform syntax validation. |
| Time limit | 15 minutes. Stop and report if the task cannot be completed within the limit. |
| Prohibited operations | Accessing secrets, production deployments, destructive commands, unreviewed dependency changes, force pushes and unauthorized file modifications. |
| Required artifacts | Reviewed diff, regression tests, actual test output and a summary of changes and limitations. |
| Human approval, failure and rollback | Require human approval before merging. If tests fail, stop and report the failure. Reject the proposed changes if necessary. |

### 9.2 Release decision

**Decision:** CONDITIONAL

The Expense Calculator is suitable for a limited educational release. All five unit tests passed, and the original application output remains unchanged. R1 and R2 were mitigated through regression tests and targeted code changes. Their residual risk scores decreased to 3 and 2 respectively.

However, the repository remains at readiness Level 0 because it does not have a configured linter or type checker. R3 and R5 remain relevant, while R6 requires further verification before autonomous agent operations can be permitted.

The release is conditional on human review, successful execution of the existing tests and restricted agent permissions. Autonomous background-agent execution and production deployment are not approved.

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



During this assignment, I worked on a small Python project called Expense Calculator. I used ChatGPT (GPT-6.2) to help me understand repository readiness, design patterns and risk management. I provided the source code, unit tests, assignment requirements and AGENTS.md as context.

The most useful AI suggestion was identifying the division-by-zero problem when calculating the average of an empty expense list. Another useful finding was the lack of validation for negative expenses. However, the suggestion about insufficient technical restrictions for background agents was difficult to verify because no background agent was configured.

I verified the risks by running commands and tests in the PyCharm terminal. Before implementing the fixes, two regression tests were unsuccessful. After the modifications, all five tests passed. I also inspected the Git diffs and checked that the original application behaviour remained unchanged.

The AGENTS.md file helped establish clear instructions for working with the repository. It defined safe commands, coding conventions, testing requirements and prohibited actions. These instructions are important because AI agents can introduce unwanted changes without proper supervision.

The final release decision was CONDITIONAL because the main correctness risks were mitigated, but some limitations remain. The project still needs additional tests, automated linting and technical restrictions for background agents.

This assignment helped me understand the importance of verifying AI suggestions, managing software risks and maintaining human control over development decisions. AI can make development faster, but testing, evidence and human review remain essential for reliable software.

---

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-07 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Requested step-by-step guidance for completing SIS 05 in PyCharm. |
| Output I used | Expense Calculator source code, three baseline unit tests and repository setup instructions. |
| Problems I found in it | The initial implementation did not handle empty lists or reject negative expenses. |
| Changes I made | Created the project files locally and committed the baseline before implementing improvements. |
| How I verified it | Ran three unit tests, executed the application and checked Python syntax. Baseline commit: `369fbf3`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-07 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Perform a read-only risk review, follow AGENTS.md and identify at least five risks across three categories without modifying files. |
| Output I used | Six proposed findings across correctness, maintainability and agent operations. |
| Problems I found in it | R4 depended on future requirements. R6 could not be fully verified because no background agent was configured. |
| Changes I made | Investigated the findings and distinguished confirmed risks from plausible risks. |
| How I verified it | Inspected source files, ran unittest, checked negative expense behaviour and reproduced the empty-list failure with a regression test. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-07 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Provided the results of the failing R1 and R2 regression tests and requested the next implementation steps. |
| Output I used | Empty-list protection in average_expense() and negative expense validation in total_expenses(). |
| Problems I found in it | The proposed validation does not cover all invalid input types. |
| Changes I made | Applied both targeted fixes locally and created separate Git commits. |
| How I verified it | Reviewed both Git diffs, ran five unit tests, executed the application and checked Python syntax. Commits: `f0bacb3` and `18e7154`. |
### 11.4 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L10 | Both mitigations were implemented and verified using regression tests. The checker expects diffs containing both added and deleted lines. The actual Git diffs contain only added lines because both fixes introduce additional validation. The original diffs were preserved without manipulation. All five unit tests pass. Mitigation commits: f0bacb3 and 18e7154. |

Final checker result: 22 PASS, 1 FAIL, 0 ERROR.