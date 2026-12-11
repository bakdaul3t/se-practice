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
| T1 | normal | P001, quantity 3 | AVAILABLE | AVAILABLE | PASS | AVAILABLE | PASS |
| T2 | normal | P001, quantity 11 | INSUFFICIENT_STOCK | INSUFFICIENT_STOCK | PASS | INSUFFICIENT_STOCK | PASS |
| T3 | boundary | P001, quantity 10 | AVAILABLE | AVAILABLE | PASS | AVAILABLE | PASS |
| T4 | boundary | P004, quantity 1 | INSUFFICIENT_STOCK | INSUFFICIENT_STOCK | PASS | INSUFFICIENT_STOCK | PASS |
| T5 | invalid | P001, quantity 0 | INVALID_INPUT | INVALID_INPUT | PASS | INVALID_INPUT | PASS |
| T6 | repeated | P002, quantity 5, twice | AVAILABLE twice; stock remains 25 | AVAILABLE twice; stock remains 25 | PASS | AVAILABLE twice; stock remains 25 | PASS |
| T7 | error | P999, quantity 2 | PRODUCT_NOT_FOUND | PRODUCT_NOT_FOUND | PASS | PRODUCT_NOT_FOUND | PASS |
| T8 | error | P001, quantity 3, stock set to -1 | SYSTEM_ERROR | SYSTEM_ERROR | PASS | SYSTEM_ERROR | PASS |
---
- Code-based: 8/8 PASS.
- Low-code: 8/8 PASS.
- Failed tests: 0.
- Simulated tests: 0.
- Tests not run: 0.

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->I provided ChatGPT with the complete Python source code
and the automated test suite. I explicitly instructed
the assistant to perform a read-only review without
modifying files or executing commands. The assistant
reviewed five areas and identified seven findings.
I independently investigate the findings before
applying any recommended fixes.

What you sent, exactly:

```text
marius@MacBook-Air-Bakdaulet-5 se-practice % for f in sis-06/code/\*.py sis-06/tests/test_inventory.py; do\
&#x20; echo "===== $f ====="\
&#x20; cat "$f"\
&#x20; echo\
done\
\===== sis-06/code/inventory.py =====\
INVENTORY = {\
&#x20;   "P001": 10,\
&#x20;   "P002": 25,\
&#x20;   "P003": 5,\
&#x20;   "P004": 0,\
}\
\
\===== sis-06/code/logic.py =====\
from validation import validate_input\
\
\
def check_stock(product_id, quantity, inventory):\
&#x20;   if not validate_input(product_id, quantity):\
&#x20;       return "INVALID_INPUT"\
\
&#x20;   if product_id not in inventory:\
&#x20;       return "PRODUCT_NOT_FOUND"\
\
&#x20;   stock = inventory[product_id]\
\
&#x20;   if type(stock) is not int or stock < 0:\
&#x20;       return "SYSTEM_ERROR"\
\
&#x20;   if stock >= quantity:\
&#x20;       return "AVAILABLE"\
\
&#x20;   return "INSUFFICIENT_STOCK"\
\
\===== sis-06/code/main.py =====\
from inventory import INVENTORY\
from logic import check_stock\
\
\
def main():\
&#x20;   print("=== Inventory Stock Checker ===")\
&#x20;   print("P001 - Notebook")\
&#x20;   print("P002 - Pen")\
&#x20;   print("P003 - Backpack")\
&#x20;   print("P004 - Pencil")\
&#x20;   print()\
\
&#x20;   product_id = input("Enter product ID: ")\
&#x20;   raw_quantity = input("Enter quantity: ")\
\
&#x20;   try:\
&#x20;       quantity = int(raw_quantity)\
&#x20;   except ValueError:\
&#x20;       print("Result: INVALID_INPUT")\
&#x20;       return\
\
&#x20;   result = check_stock(product_id, quantity, INVENTORY)\
\
&#x20;   print(f"Result: {result}")\
\
\
if \_\_name\_\_ == "\_\_main\_\_":\
&#x20;   main()\
\
\===== sis-06/code/validation.py =====\
import re\
\
\
def validate_input(product_id, quantity):\
&#x20;   if not isinstance(product_id, str):\
&#x20;       return False\
\
&#x20;   if not re.fullmatch(r"P[0-9]{3}", product_id):\
&#x20;       return False\
\
&#x20;   if type(quantity) is not int:\
&#x20;       return False\
\
&#x20;   if not 1 <= quantity <= 100:\
&#x20;       return False\
\
&#x20;   return True\
\
\===== sis-06/tests/test_inventory.py =====\
import sys\
import unittest\
from pathlib import Path\
\
sys.path.insert(\
&#x20;   0, str(Path(\_\_file\_\_).resolve().parents[1] / "code")\
)\
\
from inventory import INVENTORY\
from logic import check_stock\
\
\
class TestInventory(unittest.TestCase):\
\
&#x20;   def setUp(self):\
&#x20;       self.inventory = INVENTORY.copy()\
\
&#x20;   def test_T1_normal_available(self):\
&#x20;       self.assertEqual(\
&#x20;           check_stock("P001", 3, self.inventory),\
&#x20;           "AVAILABLE"\
&#x20;       )\
\
&#x20;   def test_T2_normal_insufficient(self):\
&#x20;       self.assertEqual(\
&#x20;           check_stock("P001", 11, self.inventory),\
&#x20;           "INSUFFICIENT_STOCK"\
&#x20;       )\
\
&#x20;   def test_T3_boundary_exact_stock(self):\
&#x20;       self.assertEqual(\
&#x20;           check_stock("P001", 10, self.inventory),\
&#x20;           "AVAILABLE"\
&#x20;       )\
\
&#x20;   def test_T4_boundary_zero_stock(self):\
&#x20;       self.assertEqual(\
&#x20;           check_stock("P004", 1, self.inventory),\
&#x20;           "INSUFFICIENT_STOCK"\
&#x20;       )\
\
&#x20;   def test_T5_invalid_quantity(self):\
&#x20;       self.assertEqual(\
&#x20;           check_stock("P001", 0, self.inventory),\
&#x20;           "INVALID_INPUT"\
&#x20;       )\
\
&#x20;   def test_T6_repeated_request(self):\
&#x20;       self.assertEqual(\
&#x20;           check_stock("P002", 5, self.inventory),\
&#x20;           "AVAILABLE"\
&#x20;       )\
&#x20;       self.assertEqual(\
&#x20;           check_stock("P002", 5, self.inventory),\
&#x20;           "AVAILABLE"\
&#x20;       )\
&#x20;       self.assertEqual(self.inventory["P002"], 25)\
\
&#x20;   def test_T7_unknown_product(self):\
&#x20;       self.assertEqual(\
&#x20;           check_stock("P999", 2, self.inventory),\
&#x20;           "PRODUCT_NOT_FOUND"\
&#x20;       )\
\
&#x20;   def test_T8_corrupted_stock(self):\
&#x20;       self.inventory["P001"] = -1\
&#x20;       self.assertEqual(\
&#x20;           check_stock("P001", 3, self.inventory),\
&#x20;           "SYSTEM_ERROR"\
&#x20;       )\
\
\
if \_\_name\_\_ == "\_\_main\_\_":\
&#x20;   unittest.main(verbosity=2)\
marius@MacBook-Air-Bakdaulet-5 se-practice % \


Perform a read-only agentic code review of my Inventory Stock Checker application for SIS 06.



Review the following five areas:

1. Correctness
2. Security
3. Maintainability
4. Testing
5. Failure handling

Identify at least five specific findings. For each finding, provide its area, severity, affected file, evidence, potential impact, recommended fix and verification method.



Check compliance with the existing feature contract and acceptance criteria. Do not modify any files or execute commands. Do not invent test results or vulnerabilities. Distinguish confirmed code defects from potential risks.



Recommend two findings that I can verify and fix manually.
```

The answer, pasted unedited:

```text
Read-Only Agentic Code Review — Inventory Stock Checker
Review date: 2026-12-11
AI assistant: ChatGPT (GPT-6.2)
Review mode: Read-only
Scope: inventory.py, validation.py, logic.py, main.py, test_inventory.py
1. Review summary
The application has a clear separation of input validation, business logic, inventory data and user-facing output. It uses fictional data, has no external dependencies and does not modify inventory during normal operations.

The previously reported test execution shows that all eight existing Python tests passed. However, the test suite does not cover every possible input or failure condition.

This review identifies seven findings across the five required review areas. No files were modified and no commands were executed during this review.
2. Findings overview
ID	Area	Severity	Classification
F1	Correctness	Medium	Confirmed by inspection
F2	Security	Low	Plausible risk
F3	Maintainability	Low	Confirmed by inspection
F4	Testing	Medium	Confirmed by inspection
F5	Failure handling	Medium	Confirmed by inspection
F6	Failure handling	Medium	Confirmed by inspection
F7	Testing	Low	Confirmed by inspection
The classifications are based on the supplied source code. Runtime verification by the student is still required before recording findings as independently confirmed.
3. Detailed findings
F1 — Inconsistent quantity parsing
Severity: Medium

Area: Correctness

Affected files: main.py, validation.py

Evidence:
quantity = int(raw_quantity)
Python's int() accepts certain textual representations, including +3, 0_3 and quantities surrounded by whitespace. Google Sheets may interpret these representations differently.

Potential impact: The code-based and low-code implementations may return different results for equivalent raw inputs. This creates a potential inconsistency between the two implementations.

Recommended fix: Explicitly define the accepted textual quantity format and implement consistent validation in both interfaces.

Verification method: Enter 0_3, +3, 3.0 and whitespace-surrounded quantities in both implementations and compare their results.

Classification: Confirmed parsing behaviour by source inspection; cross-platform inconsistency remains plausible until tested.
F2 — Inventory data can be modified accidentally
Severity: Low

Area: Security — data integrity

Affected file: inventory.py

Evidence:
INVENTORY = {    "P001": 10,    "P002": 25,    "P003": 5,    "P004": 0,}
The inventory is stored in a mutable global dictionary.

Potential impact: Future application components could accidentally modify inventory quantities, affecting subsequent availability checks.

The current implementation does not modify the dictionary during normal execution, so this is not evidence of an existing data integrity incident.

Recommended fix: Consider using a read-only mapping or exposing inventory data through a controlled interface.

Verification method: Inspect all references to INVENTORY and check whether any component modifies the original dictionary.

Classification: Plausible risk.
F3 — Product information is duplicated
Severity: Low

Area: Maintainability

Affected files: main.py, inventory.py

Evidence:
print("P001 - Notebook")print("P002 - Pen")print("P003 - Backpack")print("P004 - Pencil")
Product IDs are maintained in both inventory.py and main.py.

Potential impact: Adding or removing a product from the inventory may require changes in multiple files. The displayed product list could become inconsistent with the actual inventory.

Recommended fix: Store product names and IDs in a shared data structure and generate the displayed list dynamically.

Verification method: Compare product IDs in both files and inspect whether adding a product to the inventory automatically updates the displayed list.

Classification: Confirmed maintainability issue.
F4 — Missing input validation test cases
Severity: Medium

Area: Testing

Affected file: test_inventory.py

Evidence:
def test_T5_invalid_quantity(self):    self.assertEqual(        check_stock("P001", 0, self.inventory),        "INVALID_INPUT"    )
The existing invalid-input test checks only quantity 0. It does not explicitly test empty product IDs, lowercase product IDs, non-integer quantities, boolean quantities or quantities greater than 100.

Potential impact: Future changes could introduce validation regressions without causing any of the existing eight tests to fail.

Recommended fix: Add tests for the missing validation cases while preserving the original eight common test cases.

Verification method: Inspect the existing test suite, add additional assertions and rerun all tests.

Classification: Confirmed test coverage gap.
F5 — Invalid inventory container causes an unhandled exception
Severity: Medium

Area: Failure handling

Affected file: logic.py

Evidence:
if product_id not in inventory:    return "PRODUCT_NOT_FOUND"
The function assumes that inventory is a valid dictionary or compatible mapping. It does not validate the container before accessing it.

Potential impact: If the inventory is unexpectedly None or another unsupported type, the function may raise an exception instead of returning SYSTEM_ERROR.

Recommended fix: Validate the inventory container before performing membership checks or accessing stock values.

Verification method: Execute the following call:
check_stock("P001", 3, None)
The predicted current behaviour is a TypeError. The recommended behaviour after correction is SYSTEM_ERROR.

Classification: Confirmed code defect by inspection, pending runtime verification.
F6 — Unexpected termination during user input
Severity: Medium

Area: Failure handling

Affected file: main.py

Evidence:
product_id = input("Enter product ID: ")raw_quantity = input("Enter quantity: ")
The input operations are outside the exception-handling block. The application handles ValueError during integer conversion but does not handle EOFError or KeyboardInterrupt.

Potential impact: Closing the input stream or cancelling input can terminate the application with a Python traceback instead of clear user-facing feedback.

Recommended fix: Catch EOFError and KeyboardInterrupt during input collection and terminate gracefully with an appropriate message.

Verification method: Run main.py and press Control+D when prompted for the product ID. Repeat using Control+C.

The predicted current behaviour is an unhandled exception. After correction, the application should terminate gracefully without a traceback.

Classification: Confirmed code defect by inspection, pending runtime verification.
F7 — No end-to-end command-line tests
Severity: Low

Area: Testing

Affected files: test_inventory.py, main.py

Evidence:
from logic import check_stock
All eight automated tests call check_stock() directly. None executes the command-line interface in main.py.

Potential impact: The existing tests could pass even if the application fails to parse user input correctly or display the expected output.

Recommended fix: Add command-line integration tests using Python's standard-library subprocess module.

Verification method: Execute main.py through an automated test, provide predefined input and compare its actual output with the expected result.

Classification: Confirmed test coverage gap.
4. Acceptance criteria compliance
Criterion	Assessment	Evidence
AC1 — Sufficient stock	PASS	Reported T1 result
AC2 — Insufficient stock	PASS	Reported T2 result
AC3 — Exact stock quantity	PASS	Reported T3 result
AC4 — Invalid input	Partially verified	T5 passed; additional invalid inputs are not tested
AC5 — Unknown product	PASS	Reported T7 result
AC6 — Invalid stock data	PASS for tested condition	T8 passed with negative stock
Repeated requests are also covered by T6, which verifies that stock remains unchanged.

The core business logic satisfies the eight reported test cases. Full compliance across all possible invalid inputs and unexpected failure conditions has not yet been established.
5. Security observations
The reviewed application does not contain database queries, network requests, shell command execution, authentication mechanisms or external package dependencies.

No direct SQL injection, command injection or credential exposure vulnerability was identified within the supplied source code.

The main security concern is inventory data integrity. Additional concerns relate to availability and robustness when unexpected input or corrupted internal data is encountered.

These observations are based on static source inspection, not a completed SAST, DAST or SCA scan.
6. Two recommended fixes
The following findings should be independently verified and corrected first:
Finding	Recommended change	Reason
F5	Validate the inventory container in logic.py.	Prevent unexpected exceptions when inventory data is unavailable or corrupted.
F6	Handle interrupted or closed input in main.py.	Improve failure handling and prevent unhandled tracebacks.
Both fixes are small, require no additional dependencies and preserve the existing feature contract.

After applying the fixes, the student should capture the Git diff, rerun the original eight tests and add regression tests for the corrected failure conditions.
7. Final assessment
Preliminary verdict
Ready with conditions
The application is functional for the defined common test cases and has a maintainable basic structure. However, unexpected inventory types, interrupted user input and incomplete validation coverage require attention.

The recommended improvements should be verified and implemented before making a final readiness decision.

Review limitations: Only the supplied Python source code and previously reported test results were reviewed. The Google Sheets implementation, exported spreadsheet, local execution environment and actual screenshot contents were not independently inspected. No files were modified, no commands were executed and no additional test results were generated.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Inconsistent quantity parsing | correctness | Python int conversion | plausible | Both 0_3 and +3 return 3. Low-code differences are not verified. |
| 2 | Mutable inventory | security | code/inventory.py | plausible | code/inventory.py contains a mutable dictionary, but no unintended modification was observed. |
| 3 | Duplicated product IDs | maintainability | code/main.py and code/inventory.py | confirmed | Product IDs are hardcoded in both code/main.py and code/inventory.py. |
| 4 | Missing validation tests | testing | tests/test_inventory.py | confirmed | T5 only checks quantity 0. Other invalid inputs are not covered. |
| 5 | Invalid inventory container | failure handling | code/logic.py | confirmed | code/logic.py:8 raised TypeError when None was passed as inventory. |
| 6 | Unhandled input interruption | failure handling | code/main.py | confirmed | code/main.py:13 raised EOFError after pressing Control+D. |
| 7 | Missing CLI tests | testing | tests/test_inventory.py | confirmed | T1 through T8 call check_stock directly without executing code/main.py. |
### 6.3 The first fix

**Finding:** #5

**What I changed, and why:**

I added a type check using Mapping from collections.abc
before accessing inventory data. This prevents a TypeError
when the inventory container is missing or invalid.

The diff (`git diff`), or `not feasible` and why:

```diff --git a/sis-06/code/logic.py b/sis-06/code/logic.py
index 61a7ae6..8df6237 100644
--- a/sis-06/code/logic.py
+++ b/sis-06/code/logic.py
@@ -1,3 +1,5 @@
+from collections.abc import Mapping
+
 from validation import validate_input
 
 
@@ -5,6 +7,9 @@ def check_stock(product_id, quantity, inventory):
     if not validate_input(product_id, quantity):
         return "INVALID_INPUT"
 
+    if not isinstance(inventory, Mapping):
+        return "SYSTEM_ERROR"
+
     if product_id not in inventory:
         return "PRODUCT_NOT_FOUND"
 
@@ -16,4 +21,4 @@ def check_stock(product_id, quantity, inventory):
     if stock >= quantity:
         return "AVAILABLE"
 
-    return "INSUFFICIENT_STOCK"
+    return "INSUFFICIENT_STOCK"
\ No newline at end of file
```

The re-test (the real output, or the T-cases run again and their results):

```text
Command:
python3 -c 'from logic import check_stock; print(check_stock("P001", 3, None))'

Before:
TypeError: argument of type 'NoneType' is not iterable

After:
SYSTEM_ERROR

test_R1_missing_inventory ... ok
```

The original eight tests also passed after the fix.
Full diff: evidence/review-fixes.diff
Test results: evidence/code-retest-results.txt

### 6.4 The second fix

**Finding:** #6

**What I changed, and why:**

I added exception handling around the user input operations
to handle EOFError and KeyboardInterrupt. This allows
the application to terminate gracefully instead of displaying
an unhandled Python traceback.

The diff (`git diff`), or `not feasible` and why:

```diff
-    product_id = input("Enter product ID: ")
-    raw_quantity = input("Enter quantity: ")
+    try:
+        product_id = input("Enter product ID: ")
+        raw_quantity = input("Enter quantity: ")
+    except (EOFError, KeyboardInterrupt):
+        print("\nResult: SYSTEM_ERROR")
+        return
```

The re-test (the real output, or the T-cases run again and their results):

```text
Before:
Enter product ID:
EOFError

After:
Enter product ID: ^D
Result: SYSTEM_ERROR

test_R2_closed_input ... ok

Ran 10 tests in 0.020s

OK
```

All eight original tests and two additional regression
tests passed.

Full diff: evidence/review-fixes.diff
Test results: evidence/code-retest-results.txt
---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Fictional inventory data, stock availability results, Python source code and spreadsheet formulas. |
| Trust boundaries | User input enters the Python application or Google Sheets. Input must be validated before inventory lookup. |
| Attack surfaces | Command-line input, spreadsheet input cells, editable inventory cells, spreadsheet sharing settings and AI-assisted development. |
| Likely misuse | Invalid quantities, malformed product IDs, corrupted inventory values, accidental formula modification and unauthorized spreadsheet editing. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Product ID validation, quantity validation and error handling. | ok | All nine dynamic security checks passed. evidence/dast-results.txt |
| Injection or XSS | SQL injection strings, XSS strings, shell metacharacters and path traversal strings. | ok | All tested strings returned INVALID_INPUT. evidence/dast-results.txt |
| Permissions | Python application operations and editable spreadsheet cells. | issue | The Python application does not require privileged operations. Spreadsheet inventory and formula cells remain editable by the owner. |
| Public sharing | Google Sheets general access settings. | ok | General access is Restricted. Only the owner is listed. |
| Secrets | Python source code and fictional inventory data. | ok | No credentials, API keys or sensitive data identified in the reviewed source code. |

Sharing settings evidence: evidence/lowcode-permissions.png

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static analysis examines source code for potential security weaknesses without running the application. | Bandit 1.9.4 scanned the Python application in code/. | 56 lines scanned. 0 low, 0 medium and 0 high severity issues. No files skipped. evidence/sast-bandit.txt |
| DAST | Dynamic analysis examines application behaviour while it is running. | Executed nine security-oriented input tests using security_checks.py against the local command-line application. | 9/9 PASS. All tested inputs returned INVALID_INPUT without unexpected errors. evidence/dast-results.txt |
| SCA | Software composition analysis identifies software dependencies and associated security risks. | Manually inspected imports in the application and test files. | No third-party application dependencies identified. Only standard-library and local modules are used. evidence/sca-imports.txt |

### Security testing limitations

Bandit did not identify any issues, but this does not prove
that the application is completely secure.

The dynamic checks were limited to the local command-line
application and selected input cases. A dedicated DAST
scanner was not used.

SCA was performed through manual dependency inspection,
not through a vulnerability database scan. Python runtime
and Google Sheets platform vulnerabilities were not assessed.

Bandit was installed in a separate virtual environment
and is not an application dependency.

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->ChatGPT received the Python source code, test cases and
terminal outputs through the conversation. It did not
have direct access to my local repository during the
read-only review. I manually executed commands, inspected
the suggested changes and applied the fixes in PyCharm.

The application does not contain an integrated AI model.
Product IDs and quantities are processed as ordinary
input data, so there is no direct runtime prompt-injection
path to a language model. However, malicious instructions
inside source code comments, external documentation or
tool outputs could influence a coding assistant.

To reduce this risk, I treat external content as untrusted
data, restrict assistant permissions, review generated
commands before execution and avoid exposing credentials
or personal information.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- |------------|---------|
| Setup | 20         | 10      |
| Implementation | 20         | 10      |
| Debugging | 10         | 5       |
| Testing | 5          | 5       |

Additional shared activities:

- Requirements and test planning: 15 minutes.
- Code-based development: 20 minutes.
- Low-code development: 10 minutes.
- Common testing: 5 minutes.
- Agentic review and fixes: 15 minutes.
- Security assessment: 10 minutes.

Total recorded time: 75 minutes.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Section 5; both implementations passed all common test cases. |
| Customization | High; logic and validation can be extended independently. | Limited by spreadsheet formulas and platform features. | Python modules and Google Sheets formula in B5. |
| Maintainability | Separate modules, automated tests and readable Git diffs. | Complex formula combines several rules in one cell. | code/logic.py, code/validation.py, lowcode/README.md. |
| Security controls | Input validation, exception handling and static analysis. | Restricted sharing and formula-based validation. | evidence/sast-bandit.txt, evidence/dast-results.txt, evidence/lowcode-permissions.png. |
| Portability / versioning | Python source files are portable and easy to track in Git. | XLSX export available, but Excel compatibility is unverified. | Git commits and lowcode/inventory-stock-checker.xlsx. |
| Cost | Free; Python standard library. | Free personal Google account. | No paid services or subscriptions used. |

### 8.3 My selection

**Selected:** code-based

Although the low-code implementation was completed faster,
I selected the code-based approach because it provides
better maintainability, customization and automated testing.

Both implementations passed 8/8 common test cases.
However, the Python version supports separate validation
and business logic modules, Git-based change tracking,
security analysis and automated regression tests.

For future improvements, these advantages are more
important than the initial development time saved by
Google Sheets.
---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | F3: duplicated product information; F4: incomplete validation test coverage; F5: invalid inventory container; F6: unhandled input interruption; F7: missing CLI integration coverage in the original tests. |
| Fixes | F5 fixed using a Mapping type check. F6 fixed by handling EOFError and KeyboardInterrupt. Two regression tests were added. |
| Remaining limitations | Duplicated product information, incomplete validation and CLI test coverage, unverified cross-platform quantity parsing and Excel compatibility. |
| Residual security risks | Accidental inventory modification, editable spreadsheet formulas and limited security testing coverage. |

### 9.2 Release decision

**Decision:** Ready with conditions

Both implementations passed all eight common test cases.
The Python implementation also passed two additional
regression tests after fixing F5 and F6.

Bandit identified no security issues, and all nine
dynamic security checks passed. However, remaining
maintainability issues, incomplete test coverage and
spreadsheet integrity risks must be considered.

The application is suitable for a small fictional
inventory demonstration, but not for production use
without further testing and security improvements.
---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->During this assignment, I learned the practical differences between code-based and low-code development. I built the same inventory checking feature using Python and Google Sheets. The low-code version was faster to implement, but the Python version provided more control over the application logic and testing.

One difficulty was configuring the Google Sheets formula. The first formula did not work, so I had to troubleshoot it. This showed me that low-code development is not always as simple as it seems.

The AI code review helped identify problems that were not detected by the original eight tests. I reproduced two errors, applied the suggested fixes and successfully passed ten automated tests. I also learned how to apply SAST, DAST and SCA to a small application.

I understood that AI-generated code should not be trusted without verification. Running tests and inspecting changes are important responsibilities of a developer.

Overall, I prefer the code-based approach because it provides better flexibility, maintainability and testing opportunities. However, I would consider low-code development for simple applications that need to be created quickly with limited resources.

**Next improvement:**Expand automated test coverage to include more invalid
input formats and end-to-end command-line tests.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-11 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Requested step-by-step guidance for SIS 06 in PyCharm, including code-based and low-code implementation. |
| Output I used | Requirements, acceptance criteria, test cases, Python source code and Google Sheets formulas. |
| Problems I found in it | The initial Google Sheets formula did not work in my environment. |
| Changes I made | Replaced the original formula with a corrected version suggested during troubleshooting. |
| Verification sources | Eight common test cases, terminal outputs, Google Sheets results and screenshots in evidence/. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-11 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Requested a read-only code review covering correctness, security, maintainability, testing and failure handling. |
| Output I used | Seven review findings and recommendations for fixing F5 and F6. |
| Problems I found in it | Two findings remained plausible because their potential impact was not fully verified. |
| Changes I made | Added Mapping validation in logic.py, exception handling in main.py and two regression tests. |
| Verification sources | Manual reproduction of TypeError and EOFError, Git diff and 10/10 passing automated tests. |

### Additional AI exchange

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-11 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Requested assistance with security assessment, comparison and reflection. |
| Output I used | Security testing instructions, security test script, report drafts, comparison matrix and reflection draft. |
| Problems I found in it | Automated security checks have limited coverage and do not guarantee complete security. |
| Changes I made | Executed security checks locally and recorded actual results in the report. |
| Verification sources | Bandit output, nine dynamic security checks, dependency inspection and Google Sheets sharing settings. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 22 checks passed. |
