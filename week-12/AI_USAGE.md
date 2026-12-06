# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex | not displayed | I used Codex to implement the code build with the deck's prompt, write and run tests, and update the report. | `app/`, `evidence/code-*.png`, `lab-report.md` |
| Codex | not displayed | I used Codex to set up and test Google Sheets and collect evidence. I did not use the builder's own AI. | `lowcode/`, `evidence/lowcode-*.jpg`, `lab-report.md` |
| Codex | not displayed | I used the deck's comparison prompt in chat. Codex proposed labels, drafted my recommendation, and helped with the final checks and documentation. | `lab-report.md`, `AI_USAGE.md`, `submission.yml` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** No. I reviewed and approved the changes in the final review. I cannot confirm that I reviewed every file before it was first accepted.
<!-- Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** Yes. The contract and expected results are in commit `ea31f8c`, before both builds.

**No booking rule was changed to make one build pass:** Yes. I reviewed the results, and the rules match the original contract.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** Yes. I reviewed the recorded results. Codex ran the tests on both builds.

**I tested only my own builds and my own account in §8:** Yes. The checks covered only my practice builds and my authorized account. Codex ran the checks, and I reviewed the findings.

**I labelled every claim in §9.3 after checking it myself:** Yes, with help from Codex. I reviewed the evidence and approved the three labels it proposed.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** Yes. I used ChatGPT (GPT-6.2) for early guidance and Codex (not displayed) for implementation, tests, documentation, and comparison. Codex also wrote the current reflection in §10, which the assignment asks me to write myself.
<!-- If "yes": which one, the exact model, and for which section. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** Yes. Codex ran the commands and copied the Node.js summary in §4.2 without changes. I reviewed the results.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

I did not identify a specific part when I reviewed the work.

Signed: Malik Bakdaulet

Date: 2026-12-07
