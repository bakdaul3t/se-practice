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

**Review of the Task 3 changes (§4.4):** The student reviewed and approved the presented implementation decisions and changes during final review. The record does not establish that the student read every file before its initial acceptance.

**The contract and T1–T8's expected results were committed before either build:** yes (`ea31f8c`, before both builds)

**No booking rule was changed to make one build pass:** Yes. Codex checked the final contract and expected results against the contract commit. The student approved the presented implementation and results.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes for both recorded builds

**Scope of §8 tests:** Codex tested only the local practice app and the practice workbook through its authorized owner account. The student reviewed and approved the security findings. The approval does not attest to personal execution of those tests or establish personal ownership of the connected account.

**Review of §9.3 claims:** Codex checked the underlying evidence and proposed the labels. The student reviewed and approved all three claims and their labels.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** Yes. I used ChatGPT (GPT-6.2) for earlier guidance and Codex (model not displayed) for both implementations, verification, documentation, and drafting the Section 10 reflection. See the activity table above.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** Yes. Codex executed the commands and reproduced the reported Node.js summary as an unchanged excerpt. The student reviewed and approved the results.

**Anything I accepted from the AI without fully understanding it:** No specific item was identified in the student’s review approval. Individual understanding was not independently established.

Approved by: Malik Bakdaulet
Date: 2026-12-07
