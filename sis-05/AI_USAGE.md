# AI Usage Disclosure — SIS #05

AI use level: D — AI-integrated.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-6.2 | Read-only risk review (Task 4) | None — read-only advisory mode |
| ChatGPT | GPT-6.2 | Baseline project and unit test generation | expense.py, test_expense.py — manually copied by the student |
| ChatGPT | GPT-6.2 | Agent instructions and pattern evaluation | AGENTS.md, report.md — manually edited by the student |
| ChatGPT | GPT-6.2 | Risk assessment and mitigation proposals | expense.py, test_expense.py, report.md — manually edited by the student |
| ChatGPT | GPT-6.2 | Report drafting and assignment guidance | report.md, AI_USAGE.md — manually edited by the student |

**The risk review ran in a mode where the assistant could not modify files, and git status showed no change afterwards:**

The assistant had no direct access to the local repository. A separate git status check immediately after the review was not recorded.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:**

Yes, with unverified technical restrictions classified as plausible.

**Every change to project/ was reviewed by me as a diff before I accepted it:**

The two mitigation diffs were inspected. A separate diff review for every initial project file was not recorded.

**AGENTS.md:**

I pasted it into the ChatGPT conversation.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement, written by me:**

No — ChatGPT assisted with drafting the weaknesses, risk labels, scores and decisions. I am responsible for reviewing and approving them. The reflection is written independently.

**Every output in report.md was pasted from a real run, unedited:**

The reported test results are based on real runs. Some failure outputs were shortened in the report, and personal directory paths were removed from the evidence file for privacy.

**No real credentials, confidential data or personal data are anywhere in sis-05/:**

No credentials or confidential data were intentionally included. Required student identification fields are included for submission purposes.

**Anything I accepted from the AI without fully understanding it:**
Yes

[Complete this honestly after reviewing the code, risk scores and report.]

Signed: Malik Bakdaulet

Date: 2026-12-07