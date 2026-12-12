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
Formatting note: Inner Markdown code fences were changed
to tildes for checker compatibility. Response content
is otherwise unchanged.
### Response

````text
Generated the first CP3 prototype in [site/](/Users/marius/PycharmProjects/se-practice/tsis-01/site) and stopped after the initial output.

~~~text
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
~~~

The portfolio includes all seven sections, a sticky three-language switch, desktop section links and a native section chooser with localized validation. Skills and Interests use asymmetric cards that collapse to one column on mobile. Projects displays a localized empty state, and Contact links to the approved GitHub profile.

I recorded the exact implementation prompt in [report.md](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md), the prompt and complete response in [ai-evidence.md](/Users/marius/PycharmProjects/se-practice/tsis-01/ai-evidence.md), and the implementation and translation assistance in [AI_USAGE.md](/Users/marius/PycharmProjects/se-practice/tsis-01/AI_USAGE.md). The CP2 record contains `52adedc`. The prototype commit hash is pending.

**Known limitations:** Language switching and the chooser require JavaScript modules served over HTTP or HTTPS. English appears in both the initial HTML and the English dictionary, so edits to English copy need synchronization. Translation review, browser and keyboard testing, performance measurement, and hosted privacy and HTTPS checks are pending. No debugging or polishing pass, deployment, commit or push was performed.
````

### My evaluation

<!-- Write below this line -->

The first prototype matched my initial requirements and included all seven sections and three languages. However, I found the typography too large and decided to add my portrait to make the website more personal.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Codex / gpt-6.2-astra |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Committed CP3 prototype e834e65, supplied portrait, approved layouts and CP4 design request. |

### Prompt

```text
We are now working on CP4. The original prototype has been committed unchanged as e834e65 and pushed to GitHub.



I reviewed the website locally. I want to improve its visual design while preserving the existing dark minimalist identity.



My requested improvements:

- Add my approved portrait from site/assets/portrait.jpg to the Hero section.
- Display the introduction on the left and the portrait on the right on desktop.
- Use a grayscale CSS filter for the portrait.
- Reduce the main name heading size by approximately 30%.
- Slightly reduce section heading sizes and excessive vertical spacing.
- Keep body text readable at approximately 16–18 px.
- Preserve the existing editorial typography and monochrome palette.
- Use a responsive single-column Hero layout on mobile.
- Optimize the portrait for web performance and remove unnecessary image metadata.
- Provide appropriate localized image alternative text.

Preserve all FR-01–FR-10 and NFR-01–NFR-07, including all seven sections, three languages, language switching, section chooser, validation and accessibility.



Update the content inventory, privacy classification and design documentation to reflect my approved portrait and layout changes. Record the actual changes since CP3. Do not invent the image owner's identity or licence.



Document this actual AI exchange and disclose AI assistance.



Do not fabricate test results.\
Do not modify the original assignment README.md or tests/.\
Do not commit or push.



Show the modified files and explain the changes.

```

### Response

```text
The Hero now places your introduction and section chooser on the left and your portrait on the right. On mobile, the portrait follows the chooser in a single column. The name heading is 30% smaller, section headings and spacing are tighter, and body copy scales from 16–18 px.

**Before committing, re-stage the portrait.** Git still has the original 6,151,432-byte image staged. The working copy is the optimized 29,592-byte JPEG. Staging the current file ensures the commit uses the smaller, metadata-stripped version.

| Modified files | Changes |
| --- | --- |
| [index.html](/Users/marius/PycharmProjects/se-practice/tsis-01/site/index.html), [styles.css](/Users/marius/PycharmProjects/se-practice/tsis-01/site/styles.css), [portrait.jpg](/Users/marius/PycharmProjects/se-practice/tsis-01/site/assets/portrait.jpg) | Added the responsive Hero and CSS grayscale filter. Resized the portrait from 4000 × 6000 to 720 × 1080, preserved its aspect ratio, removed embedded personal metadata and reserved its layout space before loading. |
| [portfolio.js](/Users/marius/PycharmProjects/se-practice/tsis-01/site/portfolio.js) and [English, Kazakh and Russian dictionaries](/Users/marius/PycharmProjects/se-practice/tsis-01/site/lang) | Added portrait alternative text that updates with the selected language. |
| [Desktop wireframe](/Users/marius/PycharmProjects/se-practice/tsis-01/design/wireframe-desktop.svg), [mobile wireframe](/Users/marius/PycharmProjects/se-practice/tsis-01/design/wireframe-mobile.svg), [site README](/Users/marius/PycharmProjects/se-practice/tsis-01/site/README.md) | Updated the layouts and deployment instructions to include the portrait. |
| [Report](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md), [AI evidence](/Users/marius/PycharmProjects/se-practice/tsis-01/ai-evidence.md), [AI disclosure](/Users/marius/PycharmProjects/se-practice/tsis-01/AI_USAGE.md) | Recorded the changes since CP3, the implementation exchange and AI assistance. The inventory records your approval for public display and leaves the photographer, rights holder and licence unconfirmed. |

**Verified locally in Chrome** at 320, 375, 768 and 1440 CSS pixels: the portrait loaded with the grayscale filter, the Hero used the intended layout, all seven sections were present, and none of the three languages caused horizontal page overflow. Language switching updated the alt text and focused the selected language button. The chooser displayed localized empty-selection feedback and moved focus to Projects after a valid selection.

These checks cover the local revision. Hosted performance, HTTPS and full CP4 acceptance testing remain pending. No commit or push was made.
```

### My evaluation

<!-- Write below this line -->

I have personally reviewed the updated desktop and mobile layouts and approved the new visual design, including the portrait and reduced typography.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Codex / gpt-6.2-astra |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Current CP4 source, CP3 commit, assignment README, report, contributor instructions and testing request. |

### Prompt

```text
We are continuing CP4 of TSIS #01.



The original prototype was committed unchanged as e834e65. I have personally reviewed the updated desktop and mobile layouts and approved the new visual design, including the portrait and reduced typography.



Read the original assignment README.md, report.md, site/AGENTS.md and all website source files.



We are now at the Testing phase.

1. Record the CP3 commit hash e834e65 in sections 2.5 and 5.1.
2. Execute at least 12 real tests covering all nine required categories:
   - Navigation
   - Language switching
   - Responsive layout
   - Links
   - Forms
   - Accessibility
   - Browser compatibility
   - Error handling
   - Deployed-site checks
3. Test all three languages.
4. Verify responsive layouts at 320, 375, 768 and 1440 pixels.
5. Check keyboard navigation, focus indicators, contrast, translation keys, metadata, UTF-8 encoding and localized validation.
6. Run Lighthouse, axe and W3C HTML validation where available.
7. Check for exposed credentials, prohibited personal information, unused code and unnecessary dependencies.
8. Verify the optimized portrait and absence of sensitive image metadata.
9. Prepare the traceability matrix linking AC-01–AC-06 to requirements and executed tests.
10. Record only actual observed results in report.md.
11. Leave deployed-site and HTTPS checks pending until CP5

```

### Response

```text
**CP4 local testing recorded 14 passes and 2 failures across 16 tests.** I tested Kazakh, Russian and English at 320, 375, 768 and 1440 CSS pixels in Chrome, and checked language switching, the portrait and the Projects chooser in Firefox. The report links AC-01–AC-06 to the executed tests and confirms the CP3 hash `e834e65` in §§2.5 and 5.1. [Testing report](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md)

| Open finding | Observation |
| --- | --- |
| Home link accessible name | All six axe scans found that the visible “BM” label is missing from the link’s accessible name. Text contrast passed in every scan. |
| Native chooser arrow keys | In headless Chrome and Firefox on macOS, three ArrowDown presses left the selection empty. Keyboard type-ahead reached Skills in all three languages and moved focus to its heading. Interactive arrow-key confirmation remains pending. |

Nu HTML Checker returned **zero messages**. Three local mobile Lighthouse runs each scored **100 Performance, 100 Accessibility, 96 Best Practices and 100 SEO**, with median LCP **1.202 s**. Lighthouse reported a missing favicon. The optimized portrait is **29,592 bytes**, has zero EXIF entries, and matches the staged copy.

The eight local test categories were exercised. The ninth category, deployed-site testing, remains pending for CP5 alongside HTTPS and hosted performance. The independent user test and personal translation review also remain open. I updated the report and AI records without changing the website, committing or pushing.
```

### My evaluation

<!-- Write below this line -->The testing results helped me understand the quality of my website. Fourteen tests passed and two failed. I learned that automated testing can identify accessibility problems that are not immediately visible to users.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Codex / gpt-6.2-astra |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | CP4 test results, source and dictionaries; scope limited to logo, native-select investigation and favicon. |

### Prompt

```text
We are continuing CP4 at the Debugging phase.



The local testing phase recorded 14 PASS and 2 FAIL across 16 tests.



Address the actual findings from the testing report:

1. Fix the Home logo link accessible name. Ensure that the accessible name includes the visible "BM" label and is correctly localized in all three languages.
2. Investigate the native section chooser ArrowDown keyboard issue. Determine whether it is a real website defect or a limitation of headless browser automation. Preserve native accessible select behavior. Do not introduce unnecessary custom keyboard handling.
3. Add an original minimal monochrome SVG favicon containing the BM initials. Match the existing website style without external dependencies.

Preserve all approved functional and non-functional requirements, the portrait, responsive layout and three-language support.



Run the affected tests again after the changes. Repeat axe scans and relevant keyboard tests. Record the actual before-and-after results and distinguish confirmed defects from testing limitations.



Update report.md, ai-evidence.md and AI_USAGE.md with the actual debugging exchange and observed results.



Leave manual user testing, personal translation review and deployed-site checks pending.



Do not fabricate results.\
Do not modify the original assignment README.md or tests/.\
Do not perform the separate refactoring or final agentic review yet.\
Do not commit or push.



Show the root causes, changed files, retest results and remaining limitations.

```

### Response

```text
Fixed the Home logo’s accessible name and added an original monochrome BM favicon. The native section chooser required no code change.

| Finding | Root cause and retest |
| --- | --- |
| **Home logo — fixed** | The old accessible name contained only the destination and omitted the visible “BM”. Chrome now exposes **BM — Басты бет**, **BM — Главная** and **BM — Home**. All six axe scans at 375 and 1440 px reported **zero violations**, down from one per scan. |
| **ArrowDown — automation limitation reproduced** | The same keystrokes left both the portfolio chooser and a bare native select empty in headless Chrome and Firefox. T-06 remains a recorded failure of that sequence. Keyboard type-ahead passed in all three languages, including localized validation and focus transfer to Skills. Interactive arrow-key behavior still needs manual confirmation. |
| **Favicon — fixed** | The missing icon previously returned 404. The new SVG returned **200** and decoded in Chrome. Lighthouse Best Practices rose from **96 to 100**; Accessibility remained **100**. |

The broader retest found one change worth retaining in the evidence: **T-11’s zero-request assertion now fails** because Chrome fetched the same-origin favicon during navigation. The observed request was a GET for the icon. The chooser submitted no form data, and cookies and browser storage remained empty.

**Changed files:** [index.html](/Users/marius/PycharmProjects/se-practice/tsis-01/site/index.html), the [three language dictionaries](/Users/marius/PycharmProjects/se-practice/tsis-01/site/lang), the new [favicon.svg](/Users/marius/PycharmProjects/se-practice/tsis-01/site/assets/favicon.svg), [report.md](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md), [ai-evidence.md](/Users/marius/PycharmProjects/se-practice/tsis-01/ai-evidence.md) and [AI_USAGE.md](/Users/marius/PycharmProjects/se-practice/tsis-01/AI_USAGE.md).

Independent user testing, personal translation review and deployed-site checks remain pending. No refactoring, final agentic review, commit or push was performed.
```

### My evaluation

<!-- Write below this line -->The AI helped fix the accessible name of the Home link and add a favicon. I personally checked the section chooser using arrow keys and confirmed that it worked correctly in Chrome.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Codex / gpt-6.2-astra |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | CP4 report and portfolio source, author-reported interactive Chrome result, T-11 scope correction and regression request. |

### Prompt

```text
We are continuing CP4 at the Refactoring phase.



I personally tested the native section chooser using the arrow keys in Chrome. The arrow keys work correctly.



Record this actual manual observation in report.md. Preserve the original failed headless test as historical evidence and distinguish it from the successful interactive test.



For T-11, preserve the original failed zero-request assertion. Explain why it was overly strict. Add and execute a requirement-aligned test that verifies no form data submission, no visitor-data collection by the website code, no external tracking requests and no browser storage writes. A same-origin GET request for the favicon is allowed.



Perform a focused maintainability refactoring:

1. Investigate duplication between the English HTML content and the English translation dictionary.
2. Reduce unnecessary duplication where practical while preserving graceful behavior when JavaScript is unavailable.
3. Review repeated JavaScript logic and CSS declarations.
4. Improve naming and organization where necessary.
5. Preserve the current approved visual design, portrait, responsive layouts and all three languages.
6. Preserve FR-01–FR-10 and NFR-01–NFR-07.
7. Avoid overengineering and unnecessary dependencies.
8. Execute regression tests after any changes.

Record actual refactoring decisions, before-and-after observations, test results and limitations in report.md.



Record the exact prompt and complete response in ai-evidence.md and update AI_USAGE.md truthfully.



Leave personal translation review, independent user testing and deployed-site checks pending.



Do not perform the final agentic review yet.\
Do not fabricate results.\
Do not modify the original assignment README.md or tests/.\
Do not commit or push.



Show the modified files, refactoring decisions and regression test results.

```

### Response

```text
**The requirement-aligned privacy test passed.** Across all three languages, all six form submissions were canceled. The only request after initial load was a same-origin GET for the favicon, with no query or body. The test observed zero external tracking requests, beacons, cookie assignments or browser-storage writes. Source inspection found no visitor-data collection in the application code.

| Test | Recorded outcome |
| --- | --- |
| T-06 / T-17 — chooser | Preserved the headless ArrowDown **FAIL** and recorded your successful interactive Chrome test separately as **PASS**. |
| T-11 / T-18 — privacy | Preserved the zero-request **FAIL**. Its assertion counted an ordinary favicon fetch as a privacy failure. T-18 checks submissions, collection, tracking and storage and **passed**. |
| T-19 / T-20 — fallback | With JavaScript disabled at 320 px, all seven English sections remained reachable. Five sample dictionary edits synchronized correctly into HTML, and a second run made no changes. |

**Refactoring and changed files.** English copy now has one editing location. After editing the dictionary, run the [fallback synchronizer](/Users/marius/PycharmProjects/se-practice/tsis-01/tools/sync-english.mjs) to refresh the static HTML. I separated language rendering from focus and scroll handling in [portfolio.js](/Users/marius/PycharmProjects/se-practice/tsis-01/site/portfolio.js), consolidated the mobile grid rule in [styles.css](/Users/marius/PycharmProjects/se-practice/tsis-01/site/styles.css), and documented the workflow in the [site README](/Users/marius/PycharmProjects/se-practice/tsis-01/site/README.md) and [contributor instructions](/Users/marius/PycharmProjects/se-practice/tsis-01/site/AGENTS.md).

The responsive regression passed at all four widths in all three languages. Six axe scans found zero violations, localized keyboard type-ahead passed in all three languages, and Nu HTML validation returned zero messages. Results and the exchange are recorded in [report.md](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md), [ai-evidence.md](/Users/marius/PycharmProjects/se-practice/tsis-01/ai-evidence.md) and [AI_USAGE.md](/Users/marius/PycharmProjects/se-practice/tsis-01/AI_USAGE.md).

Personal translation review, independent user testing, deployed-site checks and final agentic review remain pending. No commit or push was made.
```

### My evaluation

<!-- Write below this line -->I approved the refactoring because it improved code maintainability without changing the visual design. The English synchronization tool reduces duplication, while the updated privacy test checks actual data collection instead of ordinary asset requests.

---

## Exchange 7

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Codex / gpt-6.2-astra |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Assignment, report, portfolio source, contributor instructions, design and synchronization tool. Review only. |

### Prompt

```text
We are now at the final Agentic Review phase of CP4 for TSIS #01.



Act as an independent senior software engineer reviewing the current website.



Read the original assignment README.md, report.md, site/AGENTS.md, all website source files, translation dictionaries, design files and the fallback synchronization tool.



Review the actual implementation against:

- FR-01–FR-10
- NFR-01–NFR-07
- AC-01–AC-06
- Security and privacy
- Accessibility
- Maintainability
- Responsive design
- Three-language completeness
- Error handling and graceful degradation
- Deployment readiness
- Assignment compliance

Provide at least five genuine, actionable review suggestions supported by actual source-code evidence.



For each suggestion, provide:

- ID
- Severity
- Affected file and code location
- Finding
- Reason
- Proposed improvement
- Trade-off
- Verification method

Distinguish confirmed defects from optional improvements and unverified risks.



Do not manufacture findings to satisfy the assignment.



Do not implement suggestions yet. I must personally review them and decide which to accept, correct or reject.



The assignment requires at least three accepted, one corrected and one rejected suggestion, with reasons and verified evidence.



Preserve the historical failed tests and successful retests.



Record the exact agentic review prompt and complete response in ai-evidence.md and section 8.2 of report.md. Update AI_USAGE.md truthfully.



Do not fill my personal decisions or evaluations on my behalf.



Do not fabricate results.\
Do not modify the original assignment README.md or tests/.\
Do not commit or push.



Present the complete review findings for my approval.

```

### Response

```text
**The portfolio implements FR-01–FR-10 on the local happy path.** I reproduced two interaction defects that the existing acceptance tests miss: the skip link leaves desktop keyboard users ahead of the section navigation, and selecting the active language can move the reader away from their place. Neither requires a visual redesign.

### Findings for your decision

**R1 · Medium · Confirmed accessibility defect**

The skip link targets `main`, whose first child is the seven-link navigation. In desktop Chrome, Tab → Enter focused `main`; the next Tab landed on the Home navigation link. The shortcut bypasses the header but still makes a keyboard user traverse the section links before reaching the Home controls. **Proposal:** target the existing focusable Home heading. **Trade-off:** the shortcut will also skip the section menu. **Verify:** repeat the sequence at desktop and phone width, confirm heading focus, and check the next Tab reaches the chooser when JavaScript is available. [index.html, lines 13 and 22–27](/Users/marius/PycharmProjects/se-practice/tsis-01/site/index.html:13)

::code-comment{title="[P2] Make Skip to content bypass the section menu" body="The next Tab after activating this link reaches the first desktop navigation item. Target the existing focusable Home heading and verify the following focus stop." file="/Users/marius/PycharmProjects/se-practice/tsis-01/site/index.html" start=13}

**R2 · Low · Confirmed interaction defect**

Every language-button activation calls `scrollIntoView()`, even when the requested language is already active. At 320 px, clicking English while reading Skills in English moved the page from y=1047 to y=867. **Proposal:** return early for the active locale while keeping the button focusable. **Trade-off:** the active button will no longer double as a jump to the section start. **Verify:** repeat the same-language click partway through Skills, then switch to Kazakh and check section visibility, focus and metadata as in AC-02. [portfolio.js, lines 45–54](/Users/marius/PycharmProjects/se-practice/tsis-01/site/portfolio.js:45)

::code-comment{title="[P3] Preserve reading position on active-language selection" body="Selecting English while already reading English scrolled Skills by 180 pixels. Short-circuit the redundant render and scroll for the active locale." file="/Users/marius/PycharmProjects/se-practice/tsis-01/site/portfolio.js" start=47 end=53}

**R3 · Medium · Confirmed maintenance failure mode**

The fallback synchronizer relies on adjacent attributes in a fixed order. In a temporary copy, I reversed two valid Home-link attributes, changed the English accessible name and ran the tool. It exited successfully while leaving the old name in the HTML. The current template follows the documented convention, but an ordinary markup edit can silently break synchronization. **Proposal:** make unsupported bindings fail with their key and filename, or update attributes by name regardless of order. **Trade-off:** a guard is smaller; order-independent support accepts more valid templates. **Verify:** repeat the reordered-attribute case, then repeat T-20’s escaping and idempotence checks. [sync-english.mjs, lines 13–21](/Users/marius/PycharmProjects/se-practice/tsis-01/tools/sync-english.mjs:13)

::code-comment{title="[P2] Detect a skipped fallback binding" body="Reordering the Home link attributes caused a successful run with stale fallback text. Detect skipped bindings or match attributes independently of order." file="/Users/marius/PycharmProjects/se-practice/tsis-01/tools/sync-english.mjs" start=15 end=17}

**R4 · Low · Optional deployment safeguard**

All three dictionaries are static imports. Blocking only `ru.js` locally left all seven English sections and native navigation available, but hid both the chooser and the entire language switch, including Kazakh. This confirms graceful English fallback and identifies the impact of one mis-served module. **Proposal:** keep the simple loader and add a CP5 check that each module is served as JavaScript and each language button actually works on the public URL. **Trade-off:** deployment verification catches a bad release but does not isolate a later resource outage. **Verify:** use a fresh browser session on the host, inspect the three module responses, then exercise FR-07 and FR-10. Public-host behavior remains unverified. [portfolio.js, lines 1–5](/Users/marius/PycharmProjects/se-practice/tsis-01/site/portfolio.js:1) · [Deployment instructions](/Users/marius/PycharmProjects/se-practice/tsis-01/site/README.md:13)

::code-comment{title="[P3] Check module delivery in the hosted smoke test" body="One blocked dictionary disabled all enhanced controls while leaving the English fallback usable. Check MIME types and actual control behavior after deployment." file="/Users/marius/PycharmProjects/se-practice/tsis-01/site/README.md" start=15}

**R5 · Low · Confirmed assignment-documentation mismatch**

The inventory instructions define `yes` as “that language version exists.” Several rows still say `Pending` for all languages even though the copy exists. For example, each dictionary contains the Projects empty state, and T-10 checked its rendered text. This obscures the distinction between implementation and personal translation approval. **Proposal:** mark verified, implemented versions `yes`; record personal review separately in §6.2. **Trade-off:** recording both statuses takes slightly more care when copy changes. **Verify:** compare each inventory row with the corresponding rendered element in all three languages before updating it. [report.md, §3.1](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md:125)

::code-comment{title="[P3] Separate translation existence from author approval" body="The Projects empty state exists in all three dictionaries. Use the template’s existence flags for verified content and keep personal review pending separately." file="/Users/marius/PycharmProjects/se-practice/tsis-01/report.md" start=136}

**R6 · Medium · Unverified publication risk**

The site README records approval from the portrait subject and says the rights holder and licence are unconfirmed. The optimized file has zero EXIF entries, which addresses metadata exposure but cannot establish permission from the photographer. **Proposal:** before public launch, record the actual basis for reuse if you can confirm it, or choose an image with known permission. **Trade-off:** replacing the image would require checking its crop, metadata, performance and alternative text again. **Verify:** compare the permission with the exact image and intended public use; keep private correspondence out of the public site. [site README, line 19](/Users/marius/PycharmProjects/se-practice/tsis-01/site/README.md:19)

::code-comment{title="[P2] Resolve portrait reuse permission before launch" body="The README accurately distinguishes subject approval from unconfirmed image rights. Record a verified basis for public reuse or select an asset with known permission." file="/Users/marius/PycharmProjects/se-practice/tsis-01/site/README.md" start=19}

### Coverage and remaining evidence

| Area | Review conclusion |
| --- | --- |
| **FR-01–FR-10 and AC-01–AC-06** | The section links, approved personal content, localized Projects empty state, GitHub handoff, privacy notice and chooser match the design. All three dictionaries have the same 35 populated keys. The existing traceability matrix supports the local acceptance paths; R1 and R2 cover additional interactions. |
| **NFR-01–NFR-03** | Previous tests covered all four widths in all three languages, keyboard traversal, contrast and six clean post-fix axe scans. The independent visitor’s 60-second usability task remains unmeasured. R1 was reproducible despite the clean scans. |
| **NFR-04–NFR-05** | T-18 supports the local application privacy claim. Translation rendering uses text and attribute assignments. No new credential or tracking issue emerged in review. Public URL privacy, certificate validity, mixed content and actual hosting behavior remain CP5 checks. |
| **NFR-06–NFR-07** | The recorded local median LCP was 1.202 s; the deployed target remains open. Shared layout, equal dictionary keys and a static English fallback support maintainability. R3 identifies a reproducible gap in the maintenance tool. |
| **Assignment evidence** | T-06 and T-11 remain historical failures alongside T-17 and T-18. Personal translation review, independent user testing and deployment evidence remain pending. Your §8.3 decisions, reasons and evaluations are yours to supply after verification. |

I recorded the exact prompt and complete review in [report.md §8.2](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md) and [ai-evidence.md, Exchange 7](/Users/marius/PycharmProjects/se-practice/tsis-01/ai-evidence.md), and updated [AI_USAGE.md](/Users/marius/PycharmProjects/se-practice/tsis-01/AI_USAGE.md). No suggestion was implemented, committed or pushed.
```

### My evaluation

<!-- Write below this line -->

R1 — Accepted: improves keyboard accessibility.
R2 — Accepted: prevents unnecessary movement when selecting the active language.
R3 — Corrected: I prefer fail-fast validation over introducing a more complex HTML parser.
R4 — Accepted: deployment module checks will help identify hosting-related failures.
R5 — Accepted: implemented translations and personal translation approval should be recorded separately.
R6 — Accepted: I confirm that I own the rights to the portrait and approve its public display.

---

## Exchange 8

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Codex / gpt-6.2-astra |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Author decisions on R1–R6, current implementation, historical failures and review probes. |

### Prompt

```text
We are finalizing CP4 following the agentic review.

My proposed review decisions are:

R1 — Accepted. Fix the skip link so keyboard users can bypass the section navigation and reach the Home content directly.

R2 — Accepted. Prevent unnecessary scrolling when the already active language is selected.

R3 — Corrected. Instead of adding complex attribute-order-independent parsing, implement a simpler fail-fast validation mechanism. Report unsupported or skipped bindings with the filename and translation key. Validate all required bindings before writing the HTML. Preserve the existing synchronization architecture.

R4 — Accepted. Add module delivery and language-switching checks to the CP5 deployment checklist. Do not claim these checks have passed before deployment.

R5 — Accepted. Update the content inventory for verified existing translations. Keep personal translation approval separate.

R6 — Pending my confirmation of portrait reuse permission.

Additionally, identify genuine alternative architecture or implementation suggestions that could reasonably be rejected based on the current requirements and codebase. Explain their benefits, costs and evidence. Do not invent unnecessary defects or record a rejection on my behalf.

Implement the approved changes and execute relevant regression tests.

Preserve the approved visual design and all existing requirements.

Record actual verification evidence and historical failures. Do not fabricate PASS results.

Update report.md, ai-evidence.md and AI_USAGE.md truthfully. Leave my personal evaluations and final decision reasons for my review.

Do not modify the original assignment README.md or tests/.

Do not commit or push.

Show the implementation results, regression test results and remaining actions.

```

### Response

```text
Implemented **R1 and R2 as accepted, R3 as corrected, and R4 and R5 as accepted**. R6 remains pending your confirmation of portrait reuse permission.

| Decision | Implementation and verification |
| --- | --- |
| R1 — Skip link | Targets the Home heading. At 320 and 1440 px, Enter focused the heading and the next Tab reached the chooser. [index.html](/Users/marius/PycharmProjects/se-practice/tsis-01/site/index.html) |
| R2 — Active language | Selecting the current language skips rendering and scrolling. All three languages retained scroll position and button focus at both widths. Switching to a different language also passed its regression. [portfolio.js](/Users/marius/PycharmProjects/se-practice/tsis-01/site/portfolio.js) |
| R3 — Fallback synchronization | The existing synchronizer validates bindings before writing. Six invalid fixtures each produced a filename-and-key error and left the input unchanged. A valid edit escaped correctly and produced byte-identical HTML on the second run. [sync-english.mjs](/Users/marius/PycharmProjects/se-practice/tsis-01/tools/sync-english.mjs) |
| R4 — Deployment checklist | Added hosted module response and MIME checks, in-place language switching, metadata, focus and chooser validation. All public-site results remain pending CP5. [Deployment checklist](/Users/marius/PycharmProjects/se-practice/tsis-01/site/README.md) |
| R5 — Translation inventory | Marked verified implemented versions in §3.1. Personal translation approval remains separate in §6.2. [Report](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md) |

**Regression results.** T-01–T-12 produced ten passes and reproduced the two historical failures: headless ArrowDown in T-06 and the zero-request assertion in T-11. Your successful interactive Chrome observation remains in T-17. T-18 passed again: six canceled form submissions, zero storage writes, and one same-origin favicon GET during interaction. All 12 language/width combinations passed, six axe scans found zero violations, the no-JavaScript navigation check passed, and Nu returned zero HTML validation messages.

**Two alternatives for your judgment:**

- **Load dictionaries on demand.** Blocking one dictionary previously disabled all enhanced controls. Independent loading could preserve the other languages during a partial deployment, at the cost of asynchronous loading, focus recovery and additional error-state tests. The current static imports already provide a working English fallback.
- **Use an HTML parser for fallback generation.** A parser could accept reordered attributes automatically. It would add a development dependency and could change serialized markup. The corrected guard now catches unsupported edits before writing, which is a practical option for this single controlled template.

The decisions and verification evidence are in [report.md §8.3](/Users/marius/PycharmProjects/se-practice/tsis-01/report.md). I also updated [AI evidence](/Users/marius/PycharmProjects/se-practice/tsis-01/ai-evidence.md) and [AI disclosure](/Users/marius/PycharmProjects/se-practice/tsis-01/AI_USAGE.md). Your final reasons, evaluations and rejection decision remain open, along with portrait permission, personal translation review, independent user testing and CP5 deployment checks. No commit or push was made.
```

### My evaluation

<!-- Write below this line -->

R7 — Rejected: loading translation dictionaries on demand would introduce unnecessary asynchronous complexity for my small static website. I prefer static imports and the existing English fallback.
