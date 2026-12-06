# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-6.2, as recorded in the setup worksheet | Earlier guidance, per the student's existing record | No directly observed file edits |
| Codex | not displayed | Repository inspection, contract completion, implementation with the exact deck prompt, code review, timing, Node tests, local Chrome verification, screenshot capture, and worksheet updates | `lab-report.md`, `AI_USAGE.md`, `app/index.html`, `app/styles.css`, `app/validation.mjs`, `app/availability.mjs`, `app/ui.mjs`, `app/availability.test.mjs`, `evidence/code-desktop.png`, `evidence/code-narrow.png` |
| Codex | not displayed | Prepared the import workbook, configured native Google Sheets formulas and checkbox, repaired locale-related parse errors, ran T1–T8 in the connected sheet, exported evidence, and updated the report. Google Sheets built-in AI was not used. | `lowcode/README.md`, `lowcode/bookings.csv`, `lowcode/formulas.json`, `lowcode/test-results.json`, `lab-report.md`, `AI_USAGE.md` |
| Codex | not displayed | Compared the two builds with the exact deck prompt in this chat, proposed three evidence labels, and drafted the recommendation. Also reviewed security and ran assignment checks. | `lab-report.md`, `AI_USAGE.md`, `submission.yml` |
| Codex | not displayed | Captured the live Google Sheets form and bookings, checked malformed input in the browser, and exported the native workbook to XLSX. | `evidence/lowcode-form.jpg`, `evidence/lowcode-bookings.jpg`, `evidence/lowcode-invalid-input.jpg`, `lowcode/smart-campus-google-sheets.xlsx`, `lowcode/README.md` |
| Codex | not displayed | Wrote the revised Section 10 reflection and inserted it at the student’s request. The assignment requires this section to be written independently by the student. Also performed the final consistency, privacy, and checker review. | `lab-report.md`, `AI_USAGE.md`, `submission.yml` |

## Student review and approval

Malik Bakdaulet reviewed and approved the presented implementation changes and decisions (§4.4), test results (§6), security findings and risks (§8), comparison matrix (§9.1), three claims and their labels (§9.3), and recommendation (§9.4) on 2026-12-07.

The approval covers the final review. The record does not establish that the student reviewed every changed file before initial acceptance. The student did not identify any AI-generated material they accepted without understanding it.

## Verification performed by Codex

| Item | Evidence |
| --- | --- |
| Contract and booking rules | Commit `ea31f8c` records the contract and expected T1–T8 results before either build. Codex compared those entries with the final report and found them unchanged. |
| Test results | Codex ran the tests on both builds. The PASS entries in §6 are observed outputs, and the Node.js summary in §4.2 is an unchanged excerpt from a real run. |
| Security review | Codex tested the local practice app and the practice workbook through its authorized owner account. The student approved the findings. The record does not establish that the student executed the tests or personally owned the connected account. |
| Comparison claims | Codex checked the evidence and proposed the three labels in §9.3. The student reviewed and approved all three claims and labels. |

The AI activity table records ChatGPT (GPT-6.2) and Codex (model not displayed), including Codex’s work on the Section 10 reflection.
