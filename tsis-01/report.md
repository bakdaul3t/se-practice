# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Malik Bakdaulet
**Group:** 16:00-19:00
**Date:** 2026-12-12

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | |
| Hosting (InfinityFree, the subdomain) | |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Classmates, course reviewers and potential collaborators. |
| User goals | Understand your background, find an example of your work, read it in a preferred language, and find a contact method you chose to publish. |
| Scope | Dark minimalist single-page portfolio with seven directly linkable sections: Home, About Me, Skills, Projects, Interests, Contact and Privacy. Use system fonts. |
| Constraints | HTML, CSS and vanilla JavaScript. Complete Kazakh, Russian and English versions. Free tools and tokens, a free InfinityFree subdomain, and HTTPS. Publish only verified content you approve. |
| Risks | A translation could overstate a skill. A project or contact link could reveal more than its label suggests. Longer translated labels could overflow on mobile. Dark colors could make text or keyboard focus hard to see. |
| Exclusions | No backend, database, authentication, paid services, external APIs, analytics, social embeds or collection of visitor data by the portfolio. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Visitors can open each of the seven named sections from the main navigation and reach the same section through a direct link. |
| FR-02 | Home introduces Bakdaulet Malik and explains what visitors can find in the portfolio. |
| FR-03 | About Me identifies KBTU and Information Systems and describes becoming a Cybersecurity Specialist as a career goal. |
| FR-04 | Skills lists Python, C++, Java, JavaScript, Figma and Microsoft Office without proficiency ratings. Pair each skill with a concrete learning example once confirmed by the author. |
| FR-05 | Projects presents only author-confirmed work, contribution and result. Until details are confirmed, show a brief empty-state message in the active language. Each eventual description must make sense without an external link. |
| FR-06 | Interests presents movies, music, books and graphic design. Include achievements only after separate confirmation. |
| FR-07 | A language control available from every section offers Қазақша, Русский and English. Switching retains the current section and updates its content, navigation, controls, messages, page title, description and document language. |
| FR-08 | Contact labels the destination as GitHub and links to the approved public profile. |
| FR-09 | Privacy explains what the portfolio itself collects or stores, what happens when a visitor opens the contact destination, and any verified hosting behavior relevant to visitors. |
| FR-10 | Visitors can use a local “Go to section” form. Choosing a section and activating Go opens it. Activating Go with no selection shows a message in the active language. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At viewport widths of 320, 375, 768 and 1440 CSS pixels, all seven sections and their controls remain readable and operable in all three languages, with zero horizontal page scrolling, clipped labels or overlapping controls. |
| NFR-02 | Usability | In a later observed test, one first-time visitor starting at Home can find Projects, switch its language and locate Contact within 60 seconds total, without prompting. |
| NFR-03 | Accessibility | Every interactive control is reachable and operable by keyboard, has a visible focus indicator and traps focus zero times. Normal text has contrast of at least 4.5:1 against its background, and large text at least 3:1. |
| NFR-04 | Privacy | A release review finds zero prohibited personal details in public URLs, source, assets or metadata. During navigation, language switching and form use, the portfolio’s own code writes zero cookies or browser-storage entries and sends zero form submissions. |
| NFR-05 | Security | The deployed public URL presents a valid HTTPS certificate. Loading and using the portfolio produces zero mixed-content requests. The release contains zero passwords, tokens or hosting credentials. |
| NFR-06 | Performance | In three cold-cache mobile Lighthouse runs on the deployed Home page under the same recorded throttling settings, median Largest Contentful Paint is at most 2.5 seconds. |
| NFR-07 | Maintainability | All three languages use one shared layout and have the same set of translation keys, with zero missing keys. Updating one project description in one language requires editing one content entry and zero layout files. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a first-time visitor, I want to move from the introduction to a named section so that I can find the information I came for. |
| US-02 | As a visitor reading Projects, I want to switch languages in place so that I can continue reading the same section. |
| US-03 | As a course reviewer, I want to connect a skill to a specific piece of work so that I can understand what the author personally did. |
| US-04 | As a potential collaborator, I want to read the author’s background and interests so that I can judge whether we share an interest. |
| US-05 | As a privacy-conscious visitor, I want to understand how contact works before opening the link so that I can decide whether to continue. |
| US-06 | As a keyboard user, I want the section chooser to explain and recover from an empty selection so that I can reach my destination independently. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open Home at a 375-pixel viewport | I choose Projects and reopen the resulting URL in a new tab | The Projects heading is visible both times and the page fits the viewport. |
| AC-02 | US-02 | I am viewing Projects in English, with a confirmed entry or its empty-state message | I switch to Қазақша, then Русский, then English | The Projects section remains in view. Its text, navigation, page title and controls match each selection, and the document language is `kk`, `ru` and `en` respectively. |
| AC-03 | US-03 | I have the approved inventory and open Skills | I read the skills and inspect Projects, following any project reference | Only approved skills appear. Until work is confirmed, Projects shows its empty state without invented entries. For each confirmed project reference, the named entry identifies the author’s task and result. |
| AC-04 | US-04 | I have the author-approved content inventory | I read About Me and Interests in each language | The published background and interests match the approved facts in each version. A future goal is described as a plan in all three. |
| AC-05 | US-05 | I can reach Privacy and Contact | I read the notice, inspect the contact label and activate the link | The notice explains the handoff, the label identifies the destination, and the link opens the approved address or profile without submitting visitor data through the portfolio. |
| AC-06 | US-06 | I reach the section chooser by keyboard | I activate Go with no selection, then choose Skills and activate Go again | I receive a visible, screen-reader-accessible message in the active language. After correction, focus reaches the Skills heading. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Check the approved inventory against the copy before publication and obtain author confirmation for any project or learning example. | US-03–05, FR-02–06, FR-08–09, NFR-04 | must | 1 | Planned |
| Design the seven-section layout, mobile navigation, language control and keyboard focus order at CP2 | US-01–02, US-06, FR-01, FR-07, FR-10, NFR-01, NFR-03 | must | 1 | Planned |
| Build the first prototype at CP3 with approved copy, section links and a shared translation structure | US-01–04, FR-01–07, NFR-07 | must | 1 | Planned |
| Complete and personally review all three versions, including metadata, Privacy, contact labels and chooser feedback | US-02, US-04–06, FR-07–10 | must | 2 | Planned |
| Test the criteria, phone layouts, keyboard use, contrast and timed visitor task. Correct observed defects | US-01–06, NFR-01–04, NFR-07 | must | 2 | Planned |
| Verify HTTPS, contact destination, public assets and performance on InfinityFree. Record observed outcomes | FR-08–09, NFR-04–06 | must | 2 | Planned |
| Shorten labels or adjust spacing where visitor feedback shows friction after mandatory criteria are met | US-01, US-06, NFR-01–02 | should | 2 | Planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-12 | 6977ae6 |  | Author approved the baseline, stories, criteria, backlog and privacy choices. Project details await confirmation. |
| CP2 Design | 2026-12-12 | 52adedc |  | Added the sitemap, desktop and mobile wireframes, UML sources and architecture. The author approved the three design decisions in §4.4. |
| CP3 Prototype | 2026-12-12 | Pending |  | First static prototype generated locally. Translation review, browser testing and hosting checks are pending. |
| CP4 Quality |  |  |  |  |
| CP5 Launch |  |  |  |  |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home — display name and introductory copy | Pending | Pending | Pending | Bakdaulet Malik supplied the display name | Name approved. Introduction awaits author review. |
| About Me — KBTU, Information Systems, career goal of becoming a Cybersecurity Specialist | Pending | Pending | Pending | Author-supplied facts and intention | Approved for public use in this scope. |
| Skills — Python, C++, Java, JavaScript, Figma, Microsoft Office | Pending | Pending | Pending | Author-supplied skill list | List approved. Learning examples await confirmation. |
| Projects — localized empty state until work is confirmed | Pending | Pending | Pending | Project copy to be reviewed by the author | No project, evidence link, team contribution or asset approved. |
| Interests — Movies, Music, Books, Graphic Design | Pending | Pending | Pending | Author-supplied interests | Approved for public use. |
| Contact — GitHub link label | Pending | Pending | Pending | Author-selected contact method | Link approved. |
| External destination — https://github.com/bakdaul3t | n/a | n/a | n/a | Author-supplied profile on GitHub | Permission covers linking to this URL. External content is outside the portfolio. |
| Privacy — data collection, hosting and contact handoff | Pending | Pending | Pending | Approved author decisions and future checks of actual hosting behavior | Final notice requires author review. |
| Shared interface — navigation, chooser, Go button, validation, metadata | Pending | Pending | Pending | Project copy to be reviewed by the author | All three versions require author review. |

Pending means release copy and translations await review. System fonts require no bundled font asset. No photographs, icons or certificate files are planned.

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Bakdaulet Malik | public | Approved display name. |
| KBTU and Information Systems | public | Approved education details. |
| Six listed technical skills and four listed interests | public | The approved lists describe skills and interests without claiming proficiency levels. |
| Cybersecurity Specialist career goal | public | Describes a future intention. |
| GitHub profile | public | Approved professional contact destination. |
| Previous school | omitted | Author chose to withhold it. |
| Student ID, grades, phone number, home address, personal documents and other private details | omitted | Excluded from all public files, assets and the subdomain. |
| Project details, achievements, qualifications and skill levels | omitted | Unconfirmed. Revisit individual details only after author confirmation. |
| Other people’s details and photos | omitted | No third-party information or permission supplied. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A harmless-looking project screenshot or profile link reveals an ID, personal email or private activity. | Planned: inspect each asset and the signed-out view of each destination. Omit anything that reveals more than you approved. |
| Copyright | A project image, icon or teammate’s work appears without permission or required credit. | Planned: record ownership and terms per item, add required credit, and omit items whose reuse rights are unclear. |
| False claims | Generated copy turns course participation into an award or describes a team result as an individual achievement. | Planned: check each claim against your own work. Describe your contribution explicitly and remove claims you cannot support. |
| Bias in generated text | A translation adds a gender assumption, prestige claim or stereotype absent from the approved original. | Planned: compare all three versions sentence by sentence for meaning, agency and tone. Rewrite wording that introduces an assumption. |
| Account security | A hosting password appears in a screenshot, or a compromised account allows someone to replace the site. | Planned: use unique passwords, enable multifactor authentication where available, and inspect release files and screenshots for credentials. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

Contact will link to [Bakdaulet Malik on GitHub](https://github.com/bakdaul3t). Visitors can choose to open the profile without providing any information to the portfolio. The site will publish neither a phone number nor a personal mailbox. Before launch, check the signed-out profile and verify hosting behavior before describing it in Privacy.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Portfolio /  (one document, shared language switch)
├── #home       Home — introduction and local section chooser
├── #about      About Me — education and career goal
├── #skills     Skills — approved technical skills
├── #projects   Projects — localized empty state until work is confirmed
├── #interests  Interests — hobbies and interests
├── #contact    Contact — outbound link to github.com/bakdaul3t
└── #privacy    Privacy — portfolio, contact handoff and hosting
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | [wireframe-desktop.svg](design/wireframe-desktop.svg) |
| Mobile | [wireframe-mobile.svg](design/wireframe-mobile.svg) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | Use case | [use-case.puml](design/use-case.puml) |
| Structure | Component | [component.puml](design/component.puml) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One UTF-8 semantic HTML document with a header, labelled navigation, a skip link and a main landmark. Home has the single primary heading. The other six sections use second-level headings. Skills and Interests use lists in a CSS grid. Projects starts with localized empty-state text. Add a contribution, result and optional evidence link only after author confirmation (FR-02–06). |
| Navigation | A compact sticky header keeps the language control and a Home link available. Wide layouts show seven fragment links. On mobile, Home contains a labelled native section chooser with all seven options. The BM Home link has a localized accessible name and returns visitors to the chooser. Direct fragments and browser Back/Forward use the same stable IDs. Go updates the fragment and focuses its heading below the sticky header. An empty choice announces localized inline feedback and retains focus on the chooser (FR-01, FR-10). |
| Language switching | Vanilla JavaScript reads one of three local dictionaries with identical keys. Start in English. Before switching, capture the section currently being read, including after manual scrolling. Update text in place, the selected language indicator, document language, title, description, chooser options and any visible validation message. Restore the section below the header after reflow while keeping keyboard focus on the language control (FR-07, NFR-07). |
| Storage | Keep the locale and chooser state in page memory. Same-origin static files load over HTTPS from InfinityFree. Chooser and language actions stay local. Contact opens the approved GitHub URL only on activation. Privacy distinguishes the portfolio’s behavior from verified host behavior and explains the external destination (FR-08–09, NFR-04–05). |

The wireframes show the full reading order and illustrate the chooser’s error state. CSS will let cards and language labels wrap, use one column on phone layouts and collapse wider grids when labels need more room, and keep DOM and visual order aligned. Use visible keyboard focus and size the sticky-header offset to its rendered height. Check all three languages at 320, 375, 768 and 1440 CSS pixels and check normal and large text against the contrast targets in NFR-01 and NFR-03.

The named Projects and Contact destinations and persistent language strip support the timed task in NFR-02. The text-led Home section, system fonts and local assets support the mobile LCP target in NFR-06. Public files and metadata will be checked for prohibited details and secrets before release. HTTPS, mixed content, timing, usability and accessibility still require verification.

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Use desktop section links and a native mobile chooser for simple navigation and room for longer translations. | A collapsible mobile menu containing seven links. | Native controls support keyboard selection and keep the header compact. From a distant section, a mobile visitor returns to the chooser via Home. |
| 2 | Use one shared layout and three local translation dictionaries to simplify maintenance. | A separate HTML page for each language. | One layout keeps all versions structurally consistent. Switching language requires updating every translated element and restoring the current section after reflow. |
| 3 | Use an asymmetric card grid for Skills and Interests, with a single-column mobile fallback. This reflects the author’s interest in minimalist graphic design. | Uniform lists at all widths. | Varied card widths give the desktop layout visual rhythm. A single column gives longer labels room on mobile at the cost of more vertical scrolling. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | Original layout and diagrams. Native controls and installed system fonts. | No third-party assets or font files distributed in the proposed design. |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** Pending author commit

The exact initial prompt:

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

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
