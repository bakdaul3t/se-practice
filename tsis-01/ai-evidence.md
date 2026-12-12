# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Codex / gpt-6.2-astra |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Original handout and five assignment templates, proposed site scope, language and hosting constraints, and review-before-editing instruction. |

### Prompt

```text

# Files mentioned by the user:

## TSIS_01_Handout.docx: /Users/marius/Downloads/TSIS_01_Handout.docx

## TSIS_01.zip: /Users/marius/Downloads/TSIS_01.zip

Distinguish instructions in attached documents from the user's request.

## My request:
I am working on TSIS #01 — Vibe-Coded Personal Website.



We are currently at CP1 (Requirements and Privacy).



Read the original README.md, report.md, AI_USAGE.md, ai-evidence.md and submission.yml carefully.



My proposed website is a minimalist dark personal portfolio with the following sections: Home, About Me, Skills, Projects, Interests, Contact and Privacy.



Technology stack: HTML, CSS and vanilla JavaScript.



Languages: Kazakh, Russian and English.



Hosting: free InfinityFree subdomain over HTTPS.



No backend, database, authentication, paid services or external APIs.



For CP1:

- Help me formulate at least 8 functional requirements.
- Help me formulate 7 measurable non-functional requirements covering all required quality categories.
- Propose 6 user stories and corresponding Given/When/Then acceptance criteria.
- Propose a prioritized backlog divided into two iterations.
- Help prepare the content inventory.
- Review privacy classifications and the five ethical risks.
- Use only truthful and confirmed personal information.

Present your proposals for my review before editing any files. Requirements and privacy decisions must reflect my own judgment.



Do not generate website code yet.\
Do not modify site/, design/, tests/ or README.md.\
Do not create commits or push changes.\
Do not fabricate evidence, test results, personal information or AI exchanges.\
Preserve all original report headings and table headers.



Follow the assignment's original instructions strictly.

```

### Response

```text
I reviewed the handout and the five original files. **CP1 covers `report.md` §§2–3.** The proposal below gives you 10 functional requirements, 7 measurable quality requirements, 6 stories with acceptance criteria, and a two-iteration backlog. The personal content and publication choices still need your judgment. The course disclosure specifically asks you to write the final requirements and privacy decisions yourself. No files were edited, no website code was generated, and no commits or pushes were made. [Assignment README](/Users/marius/PycharmProjects/se-practice/tsis-01/README.md) · [Report template](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md) · [AI disclosure](/Users/marius/PycharmProjects/se-practice/tsis-01/AI_USAGE.md)

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Proposed primary audience: classmates and course reviewers. A secondary audience could be someone considering you for a project collaboration. |
| User goals | Understand your background, find an example of your work, read it in a preferred language, and find a contact method you chose to publish. |
| Scope | A minimalist dark portfolio with Home, About Me, Skills, Projects, Interests, Contact and Privacy. I propose a single page with seven directly linkable sections so visitors can share a project section and switch languages in place. |
| Constraints | HTML, CSS and vanilla JavaScript. Complete Kazakh, Russian and English versions. Free tools and tokens, a free InfinityFree subdomain, and HTTPS. Publish only verified content you approve. |
| Risks | A translation could overstate a skill. A project or contact link could reveal more than its label suggests. Longer translated labels could overflow on mobile. Dark colors could make text or keyboard focus hard to see. |
| Exclusions | Backend, database, authentication, paid services and external APIs. I also propose excluding analytics, embedded social widgets and visitor-message collection. |

### 2.2 Requirements

| ID | Functional requirement |
| --- | --- |
| FR-01 | Visitors can open each of the seven named sections from the main navigation and reach the same section through a direct link. |
| FR-02 | Home introduces the portfolio using your approved public display name or alias and a one-sentence description of what visitors can find. |
| FR-03 | About Me presents the education details you approve, with separate wording for current study, previous schooling and future plans. |
| FR-04 | Skills pairs each published skill with a concrete learning example, such as a confirmed subject and a task you actually completed. |
| FR-05 | Projects identifies the work, your contribution and an observable result. A visitor can read the description even if there is no public repository or demo. |
| FR-06 | Interests presents your approved interests, hobbies or extracurricular activities. Any achievement you choose to include is described in terms you can substantiate. |
| FR-07 | A language control available from every section offers Қазақша, Русский and English. Switching retains the current section and updates its content, navigation, controls, messages, page title, description and document language. |
| FR-08 | Contact identifies one approved professional contact method, names its destination and lets the visitor open it. |
| FR-09 | Privacy explains what the portfolio itself collects or stores, what happens when a visitor opens the contact destination, and any verified hosting behavior relevant to visitors. |
| FR-10 | As a proposed way to meet the assignment’s later form and validation requirements, visitors can use a local “Go to section” form. Choosing a section and activating Go opens it. Activating Go with no selection shows a message in the active language. |

**FR-10 is a design choice for your review.** The original report expects a translated validation message and an executed forms test. A local section chooser gives both a real purpose without asking visitors for names, email addresses or messages. On mobile, it could serve as the main navigation to avoid duplicating controls.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At viewport widths of 320, 375, 768 and 1440 CSS pixels, all seven sections and their controls remain readable and operable in all three languages, with zero horizontal page scrolling, clipped labels or overlapping controls. |
| NFR-02 | Usability | In a later observed test, one first-time visitor starting at Home can find a project, switch its language and locate Contact within 60 seconds total, without prompting. |
| NFR-03 | Accessibility | Every interactive control is reachable and operable by keyboard, has a visible focus indicator and traps focus zero times. Normal text has contrast of at least 4.5:1 against its background, and large text at least 3:1. |
| NFR-04 | Privacy | A release review finds zero prohibited personal details in public URLs, source, assets or metadata. During navigation, language switching and form use, the portfolio’s own code writes zero cookies or browser-storage entries and sends zero form submissions. |
| NFR-05 | Security | The deployed public URL presents a valid HTTPS certificate. Loading and using the portfolio produces zero mixed-content requests. The release contains zero passwords, tokens or hosting credentials. |
| NFR-06 | Performance | In three cold-cache mobile Lighthouse runs on the deployed Home page under the same recorded throttling settings, median Largest Contentful Paint is at most 2.5 seconds. |
| NFR-07 | Maintainability | All three languages use one shared layout and have the same set of translation keys, with zero missing keys. Updating one project description in one language requires editing one content entry and zero layout files. |

The performance and usability numbers are proposed targets. They become results only after someone performs the checks.

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a first-time visitor, I want to move from the introduction to a named section so that I can find the information I came for. |
| US-02 | As a visitor reading Projects, I want to switch languages in place so that I can continue reading the same work. |
| US-03 | As a course reviewer, I want to connect a skill to a specific piece of work so that I can understand what the author personally did. |
| US-04 | As a potential collaborator, I want to read the author’s background and interests so that I can judge whether we share an interest. |
| US-05 | As a privacy-conscious visitor, I want to understand how contact works before opening the link so that I can decide whether to continue. |
| US-06 | As a keyboard user, I want the section chooser to explain and recover from an empty selection so that I can reach my destination independently. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open Home at a 375-pixel viewport | I choose Projects and reopen the resulting URL in a new tab | The Projects heading is visible both times and the page fits the viewport. |
| AC-02 | US-02 | I am reading a project in English | I switch to Қазақша, then Русский, then English | The same project remains in view. Its text, navigation, page title and controls match each selection, and the document language is `kk`, `ru` and `en` respectively. |
| AC-03 | US-03 | An approved skill refers to an approved project | I follow that reference | I reach the named project and can identify the author’s task and its stated result. |
| AC-04 | US-04 | I have the author-approved content inventory | I read About Me and Interests in each language | The published background and interests match the approved facts in each version. A future goal is described as a plan in all three. |
| AC-05 | US-05 | I can reach Privacy and Contact | I read the notice, inspect the contact label and activate the link | The notice explains the handoff, the label identifies the destination, and the link opens the approved address or profile without submitting visitor data through the portfolio. |
| AC-06 | US-06 | I reach the section chooser by keyboard | I activate Go with no selection, then choose Skills and activate Go again | I receive a visible, screen-reader-accessible message in the active language. After correction, focus reaches the Skills heading. |

### 2.4 Backlog

Within each iteration, rows are ordered by priority. Iteration 1 establishes the content and a navigable prototype. Iteration 2 completes the three-language experience and verifies the release. The assignment’s CP1–CP5 checkpoint order still applies.

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Decide publication boundaries, select a contact method, and verify the facts and ownership behind each proposed item | US-03–05, FR-02–06, FR-08–09, NFR-04 | must | 1 | Proposed |
| Design the seven-section layout, mobile navigation, language control and keyboard focus order at CP2 | US-01–02, US-06, FR-01, FR-07, FR-10, NFR-01, NFR-03 | must | 1 | Proposed |
| Build the first prototype at CP3 with approved copy, section links and a shared translation structure | US-01–04, FR-01–07, NFR-07 | must | 1 | Proposed |
| Complete and personally review all three versions, including metadata, Privacy, contact labels and chooser feedback | US-02, US-04–06, FR-07–10 | must | 2 | Proposed |
| Test the criteria, phone layouts, keyboard use, contrast and timed visitor task. Correct observed defects | US-01–06, NFR-01–04, NFR-07 | must | 2 | Proposed |
| Verify HTTPS, contact destination, public assets and performance on InfinityFree. Record observed outcomes | FR-08–09, NFR-04–06 | must | 2 | Proposed |
| Shorten labels or adjust spacing where visitor feedback shows friction after mandatory criteria are met | US-01, US-06, NFR-01–02 | should | 2 | Proposed |

For **§2.5 Checkpoints**, this conversation provides planning material. Enter the actual CP1 date, pushed commit and changes when that checkpoint exists. The handout lists the final deadline as **11 December 2026 at 23:59 Almaty time**, which has passed as of 12 December. Use actual dates throughout. [Original handout](</Users/marius/Downloads/TSIS_01_Handout.docx>)

### 3.1 Content inventory

`Pending` means the item is proposed and a finished language version has not been confirmed. The template uses `yes` once that version exists and `n/a` for a genuinely language-independent asset. The stack is a confirmed project choice. It does not establish your skill level, major, previous school or achievements.

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home — display name or alias and portfolio introduction | Pending | Pending | Pending | Your chosen public identity and original introduction | You approve the exact display name and wording |
| About Me — KBTU education, major, previous high school, future study or career plans | Pending | Pending | Pending | Details supplied and checked by you | Decide separately which educational details to publish |
| Skills — completed subjects or learning portfolio, with one concrete example per listed skill | Pending | Pending | Pending | Your account of work you completed | Approve your descriptions and check rights before sharing course material |
| Projects — title, purpose, personal contribution, result and optional evidence link | Pending | Pending | Pending | Your work or explicitly identified team work | Confirm ownership, contribution and permission for each linked or reproduced item |
| Interests — interests, hobbies, extracurricular activities and any verified achievement | Pending | Pending | Pending | Your own account | Approve each item and omit identifying details about others unless permitted |
| Contact — destination label and one professional link | Pending | Pending | Pending | Account or mailbox you control, still to be chosen | Review the destination as a signed-out visitor before approval |
| Privacy — site behavior, hosting and contact handoff | Pending | Pending | Pending | Your wording based on the implementation and verified host behavior | Approve the wording after checking it against the release |
| Shared interface — section names, language controls, Go button, validation message, page title and description | Pending | Pending | Pending | Project copy and translations reviewed by you | Review meaning and spelling in all three languages |

For the minimalist design, I propose starting with text and system fonts. If you choose a photo, icon, screenshot, external link or other asset, give **each actual item its own inventory row** with its source, owner and licence or permission. Translated captions and alternative text need language review even when the image is shared across versions. Certificates, transcripts and ID documents are excluded from publication by the brief.

### 3.2 Personal details

These are proposed classifications for you to accept or change. In this assignment, `private` specifically means **behind real authentication**. With your chosen architecture, an unpublished detail belongs under `omitted`. The report can name the category without recording its sensitive value.

| Detail | Decision | Why |
| --- | --- | --- |
| Chosen display name or alias | public, if approved | Gives the portfolio a recognizable author while letting you choose how you appear. |
| University, major and previous school | public, individually if approved | Relevant to the education brief. Decide separately whether naming the previous school is comfortable. |
| Skills, subjects, projects, achievements, interests and future plans | public, item by item if approved | Each statement should serve a visitor goal and be something you can verify and explain. |
| One professional contact destination | public, if approved | Gives visitors a route you deliberately selected. |
| Student ID, other private identifiers, home address, phone number, grades and personal documents | omitted | The brief prohibits publication. This includes the student ID in the subdomain and identifiers visible inside images. |
| Personal mailbox, private photos and precise routine or location | omitted | The proposed portfolio works without these details. |
| Other people’s names, images or identifying details | omitted by default | A specific item requires permission before publication. |

### 3.3 Privacy and ethical risks

The original final column asks what you **did**. These entries describe proposed actions for review. Change them to past tense only after taking the action.

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A harmless-looking project screenshot or profile link reveals an ID, personal email or private activity. | Proposed: inspect each asset and the signed-out view of each destination. Omit anything that reveals more than you approved. |
| Copyright | A project image, icon or teammate’s work appears without permission or required credit. | Proposed: record ownership and terms per item, add required credit, and omit items whose reuse rights are unclear. |
| False claims | Generated copy turns course participation into an award or describes a team result as an individual achievement. | Proposed: check each claim against your own work. Describe your contribution explicitly and remove claims you cannot support. |
| Bias in generated text | A translation adds a gender assumption, prestige claim or stereotype absent from the approved original. | Proposed: compare all three versions sentence by sentence for meaning, agency and tone. Rewrite wording that introduces an assumption. |
| Account security | A hosting password appears in a screenshot, or a compromised account allows someone to replace the site. | Proposed: use unique passwords, enable multifactor authentication where available, and inspect release files and screenshots for credentials. |

### 3.4 Contact method

My proposed default is **one professional profile link you already control**, provided you approve what a signed-out visitor can see there. A dedicated professional email is another valid choice if you prefer to publish that address. Either works with a static site. A profile link avoids displaying an email address on the portfolio, but the destination may reveal a name, activity or other accounts. That destination is part of the privacy decision.

**For your review**, the most important inputs are your intended audience, whether you want the local section chooser, which education details you want public, one genuine skill–project–contribution example, and your preferred contact method. You can answer with categories such as “omit previous school” or “professional profile, URL later.” There is no need to share an identifier or private contact detail here.

If you retain this conversation as planning evidence, the template calls for the exact prompt, complete response and **your own evaluation** of what you accepted, changed or rejected. Counts, test verdicts and release facts belong in the declaration only when observed. [AI evidence template](/Users/marius/PycharmProjects/se-practice/tsis-01/ai-evidence.md) · [Submission declaration](/Users/marius/PycharmProjects/se-practice/tsis-01/submission.yml)
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->The AI provided a clear and structured plan for my personal website. I accepted the proposed requirements because they matched my goals. I chose a single-page website because it is easier to navigate and maintain. I approved the section chooser because it improves navigation without collecting personal data. I decided not to include unconfirmed projects or sensitive personal information to keep my website truthful and secure.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Codex / gpt-6.2-astra |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Original README, report §§2–4, both wireframes and UML sources, approved public details and first-output constraints. |

### Prompt

```text
We are now working on CP3 — Vibe-Coded Implementation of TSIS #01.



Repository: se-practice\
Branch: tsis-01\
CP1 commit: 6977ae6\
CP2 commit: 52adedc\
Pull Request: [https://github.com/bakdaul3t/se-practice/pull/11](https://github.com/bakdaul3t/se-practice/pull/11)



Read the original README.md, approved requirements in report.md sections 2–3, architecture and design decisions in section 4, and all files in design/.



Generate the first usable version of my personal portfolio website inside site/.

## Approved personal information

- Name: Bakdaulet Malik
- University: KBTU
- Major: Information Systems
- Career goal: Cybersecurity Specialist
- Skills: Python, C++, Java, JavaScript, Figma, Microsoft Office
- Interests: Movies, Music, Books, Graphic Design
- Contact: [https://github.com/bakdaul3t](https://github.com/bakdaul3t)

Project details are not confirmed. Use a truthful localized empty state in Projects. Do not invent achievements, experience, qualifications or projects.

## Design

- Original dark minimalist design.
- Black and white color palette with subtle neutral accents.
- Large editorial typography.
- Asymmetric bento-style cards for skills and interests.
- Single-column mobile fallback.
- Follow the approved desktop and mobile wireframes.
- Use system fonts.

## Functional requirements

Implement all approved FR-01–FR-10.



Include seven sections: Home, About Me, Skills, Projects, Interests, Contact and Privacy.



Support Kazakh, Russian and English using one shared layout and three separate local translation dictionaries.



Translate navigation, content, buttons, validation messages and metadata.



Keep the language switch accessible throughout the page. Preserve the current section and keyboard focus when switching languages.



Implement desktop navigation and a mobile section chooser with localized empty-selection validation.

## Technical constraints

- Semantic HTML5.
- CSS3.
- Vanilla JavaScript.
- UTF-8 encoding.
- Correct document language attributes.
- Responsive desktop and mobile layouts.
- Accessible keyboard navigation and visible focus indicators.
- No backend, database, authentication, analytics, cookies, browser storage, external APIs or paid dependencies.
- No collection of visitor data.
- Compatible with free InfinityFree static hosting over HTTPS.
- Never publish prohibited personal information or credentials.

Create site/README.md and site/AGENTS.md according to the assignment.

## Engineering evidence

Save this exact initial implementation prompt in report.md section 5.1.



Record the actual implementation exchange in ai-evidence.md, including the exact prompt and complete response.



Update AI_USAGE.md truthfully.



Record CP2 commit 52adedc in section 2.5.



Leave the first prototype commit hash pending until I commit.



Generate the first usable output once, then stop. Do not perform a subsequent debugging, refactoring or polishing pass before I commit the initial output unchanged.



Do not fabricate tests, evidence, scores or deployment results.



Do not modify the original assignment README.md, tests/ or submission.yml.



Do not commit or push.



Show the generated file structure, implementation summary and known limitations.

```

### Response

````text
Generated the first CP3 prototype in [site/](/Users/marius/PycharmProjects/se-practice/tsis-01/site) and stopped after the initial output.

```text
site/
├── index.html
├── styles.css
├── portfolio.js
├── lang/
│   ├── kk.js
│   ├── ru.js
│   └── en.js
├── README.md
└── AGENTS.md
```

The portfolio includes all seven sections, a sticky three-language switch, desktop section links and a native section chooser with localized validation. Skills and Interests use asymmetric cards that collapse to one column on mobile. Projects displays a localized empty state, and Contact links to the approved GitHub profile.

I recorded the exact implementation prompt in [report.md](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md), the prompt and complete response in [ai-evidence.md](/Users/marius/PycharmProjects/se-practice/tsis-01/ai-evidence.md), and the implementation and translation assistance in [AI_USAGE.md](/Users/marius/PycharmProjects/se-practice/tsis-01/AI_USAGE.md). The CP2 record contains `52adedc`. The prototype commit hash is pending.

**Known limitations:** Language switching and the chooser require JavaScript modules served over HTTP or HTTPS. English appears in both the initial HTML and the English dictionary, so edits to English copy need synchronization. Translation review, browser and keyboard testing, performance measurement, and hosted privacy and HTTPS checks are pending. No debugging or polishing pass, deployment, commit or push was performed.
````

### My evaluation

<!-- Write below this line -->For a first attempt, the website turned out pretty well. All the buttons work, but I would still do some more work on the design.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->
