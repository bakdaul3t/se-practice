# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Malik Bakdaulet
**Group:** 16:00-19:00
**Date:** 2026-12-12

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| |                   |
| --- |-------------------|
| Vibe-coding platform and plan (`free` and its name) | Plus and Codex    |
| Assistant (tool) | Codex and ChatGPT |
| Exact model (with its version, or `not displayed`) |  gpt-6.2-astra; GPT-6.2       |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) |  HTML5, CSS3, Vanilla JavaScript  |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) |  Kazakh (kk), Russian (ru), English (en)     |
| Hosting (InfinityFree, the subdomain) |  	InfinityFree, bakdauletmalik.rf.gd   |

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

| Checkpoint | Date       | Commit | Questions asked | What changed |
| --- |------------| --- | --- | --- |
| CP1 Requirements | 2026-12-12 | 6977ae6 |  | Author approved the baseline, stories, criteria, backlog and privacy choices. Project details await confirmation. |
| CP2 Design | 2026-12-12 | 52adedc |  | Added the sitemap, desktop and mobile wireframes, UML sources and architecture. The author approved the three design decisions in §4.4. |
| CP3 Prototype | 2026-12-12 | e834e65 |  | First static prototype generated locally. Translation review, browser testing and hosting checks are pending. |
| CP4 Quality | 2026-12-12 | ecf10d9 |  | Since e834e65: revised the Hero, added the approved portrait and favicon, tested the localized UI, refactored fallback synchronization and acted on the agentic review. The author confirmed translation review, portrait rights and the independent test. Local evidence is recorded below. |
| CP5 Launch | 2026-12-12 | 2d56b50 |  |  Published website on InfinityFree, added launch evidence, deployed-site checks and reflection.|

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home — display name and introductory copy | yes | yes | yes | Bakdaulet Malik supplied the display name | Name approved. The author personally reviewed the three language versions. |
| Home — portrait (assets/portrait.jpg) | n/a | n/a | n/a | Bakdaulet Malik supplied the image and confirms ownership of its rights. | The rights holder approves public display on this portfolio. |
| Browser tab icon — BM initials | n/a | n/a | n/a | Original AI-assisted SVG drawn for this portfolio | No external artwork or font dependency. |
| Portrait alternative text | yes | yes | yes | AI-assisted site copy | The author reviewed the translations and found them correct. |
| About Me — KBTU, Information Systems, career goal of becoming a Cybersecurity Specialist | yes | yes | yes | Author-supplied facts and intention | Approved for public use in this scope. |
| Skills — Python, C++, Java, JavaScript, Figma, Microsoft Office | yes | yes | yes | Author-supplied skill list | List approved. Learning examples await confirmation. |
| Projects — localized empty state until work is confirmed | yes | yes | yes | Author-reviewed localized empty state | No project, evidence link, team contribution or asset approved. |
| Interests — Movies, Music, Books, Graphic Design | yes | yes | yes | Author-supplied interests | Approved for public use. |
| Contact — GitHub link label | yes | yes | yes | Author-selected contact method | Link approved. |
| External destination — https://github.com/bakdaul3t | n/a | n/a | n/a | Author-supplied profile on GitHub | Permission covers linking to this URL. External content is outside the portfolio. |
| Privacy — data collection, hosting and contact handoff | yes | yes | yes | Approved author decisions and future checks of actual hosting behavior | Translations reviewed. Hosting behavior awaits CP5 verification. |
| Shared interface — navigation, chooser, Go button, validation, metadata | yes | yes | yes | AI-assisted project copy | Author reviewed all three versions. |

The language columns record implementation. The author’s personal translation review is recorded in §6.2. System fonts require no bundled font asset. The Home portrait is the only approved photograph. The favicon uses original vector paths. No certificate files are planned.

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
| Author’s approved portrait | public | The author owns the rights and approves public display of this specific photo on Home. The published derivative excludes embedded personal metadata. |
| Other people’s details and photos | omitted | No third-party information or permission supplied. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A harmless-looking project screenshot or profile link reveals an ID, personal email or private activity. | T-15 inspected the optimized portrait metadata. T-05 checked the GitHub destination; its signed-out public content remains a launch check. |
| Copyright | A project image, icon or teammate’s work appears without permission or required credit. | The author confirmed ownership and authorized public display of the portrait. The favicon is original project artwork (§3.1). |
| False claims | Generated copy turns course participation into an award or describes a team result as an individual achievement. | T-10 compared the published content with the approved inventory. Projects retains its localized empty state. |
| Bias in generated text | A translation adds a gender assumption, prestige claim or stereotype absent from the approved original. | The author personally reviewed Kazakh, Russian and English and found the translations correct. |
| Account security | A hosting password appears in a screenshot, or a compromised account allows someone to replace the site. | §5.2 records the local source scan. Hosting-account protections and future screenshot checks are outside that result. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

Contact will link to [Bakdaulet Malik on GitHub](https://github.com/bakdaul3t). Visitors can choose to open the profile without providing any information to the portfolio. The site will publish neither a phone number nor a personal mailbox. Before launch, check the signed-out profile and verify hosting behavior before describing it in Privacy.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Portfolio /  (one document, shared language switch)
├── #home       Home — introduction, local section chooser and approved portrait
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
| Page or component structure | One UTF-8 semantic HTML document with a header, labelled navigation, a skip link and a main landmark. Home pairs the introduction and chooser on the left with a grayscale portrait on the right. At phone widths the portrait follows the text and controls. Explicit image dimensions reserve space during loading. Home has the single primary heading. The other six sections use second-level headings. Skills and Interests use lists in a CSS grid. Projects starts with localized empty-state text. Add a contribution, result and optional evidence link only after author confirmation (FR-02–06). |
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
| none | Original layout and diagrams. Native controls and installed system fonts. | No bundled code or font licences. See §3.1 for the supplied portrait and its permission status. |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** e834e65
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
| Unused code | Inspected HTML bindings, JS imports, handlers and CSS against the page. All 34 original translation keys and the new homeLink key have consumers. The site uses all three local JS dictionaries via the page controller. No unused application code identified. The refactoring reused the language-button list and consolidated the repeated mobile grid declaration. |
| Placeholder text | Checked for Lorem ipsum and John Doe and reviewed visible strings. Projects uses the approved localized empty state. |
| Fabricated claims | Compared education, career goal, skills, interests and empty Projects against §§2–3. No unapproved claim identified. |
| Exposed secrets | Reviewed site files and scanned for private-key headers, token patterns, credential assignments and email addresses. Zero matches. Assignment checks W2 and W3 passed. |
| Unnecessary packages | No package manifest, dependencies directory, third-party runtime imports or external assets in the portfolio. Test tools ran outside site/. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| projects | navigation | Жобалар | Проекты | Projects |
| privacy | navigation | Құпиялық | Конфиденциальность | Privacy |
| go | button | Өту | Перейти | Go |
| error | validation | Жалғастыру үшін бөлімді таңдаңыз. | Чтобы продолжить, выберите раздел. | Choose a section to continue. |
| title | metadata | Bakdaulet Malik — Жеке портфолио | Bakdaulet Malik — Личное портфолио | Bakdaulet Malik — Personal portfolio |
| description | metadata | Bakdaulet Malik: ҚБТУ-дағы оқуым, дағдыларым және қызығушылықтарым. | Учёба в КБТУ, навыки и интересы Bakdaulet Malik. | Education, skills and interests of Bakdaulet Malik at KBTU. |
| empty | content | Әзірге жарияланған жобалар жоқ. | Пока нет опубликованных проектов. | No projects published yet. |
| portrait | content | Бақдәулет Мәліктің портреті | Портрет Бакдаулета Малика | Portrait of Bakdaulet Malik |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Codex assisted with translation drafts. Automation compared rendered strings and metadata to the dictionaries. The author personally reviewed Kazakh, Russian and English and found the translations correct. |
| How the switch keeps the visitor on the same page | T-03 activated each visible language button while reading Projects. The heading stayed visible and the selected button retained focus. |
| `lang` attribute per language | kk / ru / en observed in the DOM. |
| UTF-8 and Kazakh letters checked on the deployed site | Pending CP5. Local text files decode as UTF-8; the browser reported UTF-8 and rendered the dictionary strings. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-10, NFR-01 | T-01, T-02, T-04 | PASS |
| AC-02 | FR-05, FR-07, NFR-07 | T-03, T-14 | PASS |
| AC-03 | FR-04, FR-05 | T-10 (current empty state) | PASS |
| AC-04 | FR-03, FR-06, FR-07 | T-03, T-10 | PASS |
| AC-05 | FR-08, FR-09, NFR-04 | T-05 (handoff), T-18 (privacy); historical T-11 counts all requests | PASS |
| AC-06 | FR-10, NFR-03 | T-13 (keyboard type-ahead), T-17 (interactive arrows); T-06 retains the headless failure | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | At 375 px choose Projects and reopen its URL in a fresh tab. | Heading visible below header in both tabs. | Projects visible twice at #projects. | PASS | Chrome 159.0.8154.58 |
| T-02 | navigation | Activate all desktop navigation links at 1440 px. | Each fragment resolves to its section. | 7/7 headings visible at matching fragments. | PASS | Chrome 159.0.8154.58 |
| T-03 | language switching | At Projects switch kk → ru → en. Compare text, labels, alt, metadata, focus and charset to local dictionaries. | Each selection keeps Projects visible and supplies the selected copy. | All checked bindings matched in 3/3 languages; Projects and focus retained. | PASS | Chrome 159.0.8154.58 |
| T-04 | responsive layout | Inspect each language at widths 320, 375, 768 and 1440, height 900. | No horizontal overflow or clipped text; expected Hero and card columns. | 12/12 combinations fit. Mobile stacked and desktop side-by-side. | PASS | Chrome 159.0.8154.58 |
| T-05 | links | Read Privacy and Contact in each locale. Activate GitHub and capture the outbound navigation before transfer. | Localized notice and label identify GitHub; approved URL receives a plain navigation. | Correct labels and notice; intercepted GET to exact profile without body. Remote availability untested. Provider response intercepted locally. | PASS | Chrome 159.0.8154.58 |
| T-06 | forms | In each language reach the chooser with Tab, submit empty with Enter, choose Skills with arrow keys, submit again. | Localized live feedback with focus returned to select; successful correction focuses Skills. | Localized error and select focus observed. Three ArrowDown keys left the native select empty; Skills was not reached. Reproduced in both headless engines. See T-13. | FAIL | Firefox 162.0, macOS 15.2 |
| T-07 | accessibility | Tab through all visible controls on desktop and back-tab from last to previous. Check outline. | Logical traversal, visible focus indicator on every control. | 15 controls reached in DOM order; 3 px focus outline, reverse Tab works. | PASS | Chrome 159.0.8154.58 |
| T-08 | accessibility | Run axe on each language at 375 and 1440 px with validation error visible. | Zero automated violations including color-contrast. | Before: BM name mismatch in 6/6 scans. After fix: zero violations in all six. Contrast passed throughout. | PASS | Chrome 159.0.8154.58 |
| T-09 | error handling | Block the portrait request and reload; switch to Kazakh and use chooser. | Localized alternative and working section navigation with missing image. | Image unavailable; Kazakh alt present; Contact reachable. | PASS | Chrome 159.0.8154.58 |
| T-10 | language switching | Compare rendered Skills, Projects, About Me and Interests against approved facts in all locales. | Six approved skills, localized empty Projects, KBTU / Information Systems, future goal and four interests. | Rendered content matched reviewed dictionary entries and approved lists in all three locales. | PASS | Chrome 159.0.8154.58 |
| T-11 | forms | Observe browser storage and requests while changing locale and using the chooser. | No cookies, stored data, or form/language network requests. | Before favicon: zero requests. After: one same-origin favicon GET during the sequence. Zero storage entries, cookies, or form submissions. The broad zero-request assertion failed. | FAIL | Chrome 159.0.8154.58 |
| T-12 | browser compatibility | Repeat load, locale/metadata change, chooser and image decode at 375 px in Firefox. | Three locales work in second engine. | Firefox 162.0: three locale changes, portrait and Projects chooser passed. | PASS | Playwright Firefox, macOS 15.2 |
| T-13 | forms | Tab to chooser, submit empty, use native type-ahead (д / н / s), Tab and Enter. | Localized error and correction to Skills entirely by keyboard. | 3/3 error strings, select focus, Skills selection, #skills and heading-skills focus observed. | PASS | Chrome 159.0.8154.58 |
| T-14 | language switching | Decode all site text as UTF-8 and compare dictionaries and binding keys. | Identical populated keys; no orphan or missing copy. | Before debugging: 34 keys. After: 35 distinct keys per dictionary, 32 markup bindings plus title, description and error consumed by JS. | PASS | Python / source |
| T-15 | responsive layout | Decode JPEG, inspect APP/EXIF blocks, dimensions and staged bytes. | Optimized derivative without sensitive camera metadata. | 720 × 1080; 29,592 bytes; APP0 JFIF only; zero EXIF entries. Staged and working bytes match. | PASS | Pillow / Git |
| T-16 | accessibility | Validate the original local index.html with Nu HTML Checker. | No validation messages. | Nu 26.12.9 returned an empty messages array. | PASS | Java / vnu.jar |
| T-17 | forms | Author personally used the native chooser with arrow keys in interactive Chrome. | Arrow keys operate the native chooser. | Author reported that the arrow keys worked. Locale, Chrome version and individual key sequence were not supplied. | PASS | Interactive Chrome, author observation |
| T-18 | forms | Start a fresh browser context with request and storage monitoring before load. Change through kk, ru and en; submit one empty and one valid choice per locale. Inspect website code for visitor-data collection. | No form payload, external tracking, cookie or browser-storage writes. A same-origin GET for the favicon is allowed. | Six submit events canceled. Eight initial local resource GETs; one subsequent GET for assets/favicon.svg. All requests had no query or body. Zero external requests, beacons, observed storage writes or cookie assignments. | PASS | Chrome 159, local HTTP, Playwright and DevTools |
| T-19 | navigation | Disable JavaScript, open Home at 320 px and follow every section link. | Readable English content and working navigation without inert controls. | All seven fragments reachable; chooser and language buttons hidden. GitHub link retained its approved URL. | PASS | Chrome 159, JavaScript disabled |
| T-20 | language switching | In a temporary copy, edit five English dictionary strings and run the fallback synchronizer twice. | Text, title, description, accessible name and image alt update with correct HTML escaping. | Five escaped replacements; the second run produced byte-identical HTML. | PASS | Local Node.js |
| T-21 | accessibility | Tab to Skip to content, press Enter, then Tab at 320 and 1440 px. | Home heading receives focus before the chooser. | Both widths: heading-home → destination. | PASS | Local Chrome 159 |
| T-22 | language switching | Scroll into Skills and reselect each active language at both widths. | Scroll position and control focus are preserved. | All six combinations retained scrollY and the selected button's focus. T-03 also passed when changing locale. | PASS | Local Chrome 159 |
| T-23 | error handling | In isolated copies, exercise six invalid or unsupported template cases and one valid English content change. | Every invalid case reports filename and key and preserves input bytes. Valid output escapes and stabilizes. | Reordered attributes, single-quoted repeated binding, unknown key, unsupported title markup, missing goal binding and nested text all failed before writing. Valid escaped output was identical on repeat. | PASS | Local Node.js |
| T-24 | deployed-site | Open the public HTTPS URL in Chrome and check language switching, navigation, portrait, chooser and mobile layout. | Website loads securely and all tested functions work. | Public website loaded successfully and the tested functions worked. | PASS | Google Chrome, InfinityFree, HTTPS |
Local runs on 12 December 2026 used the CP4 working tree based on e834e65, macOS 15.2 and loopback HTTP. Deployed-site checks are reserved for CP5 and excluded from the executed count. For AC-02, a locator click initially scrolled the page before activation. Repeating at the visible sticky buttons’ screen coordinates kept the Projects heading at y=124 below the 57 px header across kk, ru and en. T-06 is a headless native-select observation. At the time of this run, interactive testing was still open. See T-17 for the subsequent author observation. T-13 exercised a separate working keyboard path. No screen-reader listening test was performed.

Debugging retests on 12 December 2026, same local environment:

- T-03/T-08: the original Home aria-label replaced the visible initials in the accessible name. A dedicated homeLink key now includes both BM and the localized destination. Browser accessibility snapshots returned “BM — Басты бет”, “BM — Главная” and “BM — Home”. T-07 again reached 15 controls with visible focus.
- T-06: the same three ArrowDown presses left the value empty on both the portfolio and an isolated native select with no CSS or JavaScript in headless Chrome and Firefox. Opening the isolated select with Space and ending with Enter also left it empty. The failure is reproducible independently of portfolio code. Subsequent interactive Chrome result: T-17. T-13 again passed in all three languages with keyboard type-ahead and focus moved to Skills.
- The original document declared no favicon. The browser tried /favicon.ico and received 404. The declared SVG now returns HTTP 200 as image/svg+xml and decodes in Chrome. T-11's stricter request-count check detected a browser GET for that icon during navigation. The observed request carried no form payload; the tested privacy behavior in AC-05 still holds.
- Responsive checks passed in all 12 locale/width combinations. Results above are local. The independent user test, personal translation review and CP5 deployment checks remain pending.

Refactoring on 12 December 2026:

- English text previously required hand edits in the dictionary and in the static page. The dictionary is now the editable source and tools/sync-english.mjs refreshes the shipped fallback. It handles the current plain-text bindings and adjacent quoted accessibility attributes. After changing English copy, run the tool before release. The deployed site needs no build service.
- Extracted renderLanguage and reused the fixed language-button list. Consolidated the identical mobile grid-column rule. The enabled layout keeps its existing visual style. In the fallback, section links remain visible on mobile and controls requiring JavaScript stay hidden.
- T-06 and T-11 retain their original automated FAIL outcomes. T-17 is the author's own Chrome observation, separate from the independent user test in §7.4. T-11 treated any browser resource fetch as a privacy failure. The requirement concerns visitor data, tracking, submissions and storage. T-18 separates initial assets and the browser's later same-origin favicon GET from application submissions. Source inspection found no visitor identifiers, telemetry calls or storage APIs in the application controller or language modules. Browser instrumentation covered requests, cookie assignments, DOM storage mutations, IndexedDB/cache opens and sendBeacon. Hosting-provider behavior is outside this local check.
- The repeated T-01–T-12 suite reproduced only the historical T-06 and T-11 failures. T-13 passed in kk, ru and en. T-04 covered 12 locale/width combinations, and T-08 returned zero axe violations across six scans. Nu returned zero messages. Independent user testing, personal translation review and public deployment checks remain pending.

After the approved review changes, T-01–T-12 again yielded ten passes and the historical T-06 and T-11 failures. T-18 and T-19 passed. All 12 responsive combinations fit; six axe scans returned zero violations. Nu HTML Checker reported zero messages. These are local results.

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Lighthouse 13.8.0 | Three fresh local mobile runs with simulated 150 ms RTT, 1638.4 Kbps throughput and 4× CPU slowdown. | Each run: Performance 100, Accessibility 100, Best Practices 96, SEO 100. Before debugging: favicon request returned 404. Targeted post-fix run: Accessibility 100, Best Practices 100, errors-in-console audit passed. Local LCP median 1.202 s; deployed NFR-06 pending. |
| axe-core 4.14.1 | All locales, 375 and 1440 px, with validation visible. | Before: one label-content-name-mismatch violation per scan on a.mark. After: zero violations in six scans. Contrast rule passed each time; zero incomplete rules. |
| Nu HTML Checker 26.12.9 | Local W3C HTML validation engine, site/index.html. | Zero messages. |
| Assignment checker | Static site checks W1–W6. | All six passed; W2 found no prohibited files/key patterns, W3 found no student ID or phone pattern. No public URL was tested. |

```text
Nu: {"version":"26.12.9 (cd5557f)","messages":[]}
Lighthouse LCP (ms), in run order: 1202.1497, 1201.3450, 1201.6486
axe violation ID: label-content-name-mismatch
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Friend (independent tester) | Portfolio user test. Individual tasks and prompting conditions were not supplied. | Author-reported completion time: 10 seconds. No additional feedback supplied. | No test-specific correction reported. |

The timing alone does not establish every condition of NFR-02. T-17 separately records the author’s personal Chrome arrow-key check.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Pending CP5 | All browser runs used loopback HTTP. |
| Input validation | Observed | T-06 and T-13. Localized validation on empty submission. |
| Secret handling | Reviewed locally | §5.2 source scan, W2/W3 and portrait metadata inspection (T-15). |
| Authentication (`none`, or the threat model) | none | Source review: static public sections, no login or restricted routes. |
| Graceful failure | Observed | T-09 blocked portrait load. Alt text remained available and the chooser worked. |
| Backup of source files | CP3 recorded | Original prototype e834e65. Current tests used the uncommitted CP4 revision. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The implementation and review prompts identified FR-01–FR-10, NFR-01–NFR-07 and the acceptance criteria in §§2–3. |
| Repository map | Prompts identified the se-practice repository, tsis-01 branch, checkpoint hashes, site/, design/ and evidence files. |
| Constraints | Prompts specified the three languages, static stack, approved public facts, unchanged assignment files and phase-specific limits. |
| Relevant files | The implementation prompt referenced the README, §§2–4 and design files. The review also referenced site/AGENTS.md, website sources, dictionaries and the fallback tool (Exchanges 2 and 7). |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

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

Complete review response:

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

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
|---| --- | --- | --- | --- |
| 1 | Target the focusable Home heading with the skip link. | accepted | Improves keyboard accessibility. | T-21 |
| 2 | Skip the redundant render and scroll for the active locale. | accepted | Prevents unnecessary movement when selecting the active language. | T-22 and T-03 |
| 3 | Keep the existing synchronizer and reject skipped or unsupported bindings before writing. | corrected | I prefer fail-fast validation over introducing a more complex HTML parser. | T-23; attribute-order-independent parsing was not adopted. |
| 4 | Add module delivery, three-language switching and chooser checks to the CP5 checklist. | accepted | Deployment module checks will help identify hosting-related failures. | site/README.md, Deployment; public execution pending. |
| 5 | Record verified language versions independently of author approval. | accepted | Implemented translations and personal translation approval should be recorded separately. | §3.1, §6.2, T-03, T-06 (localized feedback observed), T-10. |
| 6 | Confirm portrait reuse permission or select an asset with known permission. | accepted | I confirm that I own the rights to the portrait and approve its public display. | §3.1 and site/README.md. |
| 7 | Load translation dictionaries on demand (A1 in the review follow-up). | rejected | Loading translation dictionaries on demand would introduce unnecessary asynchronous complexity for my small static website. I prefer static imports and the existing English fallback. | site/portfolio.js imports three dictionaries. The R4 probe demonstrated English fallback after a blocked module; T-19 checked the fallback without JavaScript. |

The decisions and reasons above were supplied by the author. R4’s public-site verification remains scheduled for CP5.

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) |https://bakdauletmalik.rf.gd |
| Final commit |2d56b50 |
| Release tag | tsis-01-release|
| Launch date | 2026-12-12|
| Hosting limitations |InfinityFree uses a browser security system that restricts automated requests. The curl HTTPS check returned SSL_ERROR_SYSCALL. The website was successfully accessed and manually tested through Google Chrome over HTTPS. |
| Known limitations |Projects section contains an empty state. English is the fallback language when JavaScript is unavailable. Hosted performance has not been measured. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- |--------| --- |
| Every language | PASS   | Pending CP5: switch kk → ru → en at Projects. Check section, control focus, document language and metadata. |
| Every navigation path |   PASS     | |
| Every asset (images, fonts, styles) |   PASS     | Pending CP5: check successful delivery and JavaScript MIME types for portfolio.js and all three locale modules in a fresh session. |
| Every form |   PASS     | Pending CP5: verify localized empty-selection feedback and focus after choosing Skills in all three languages. |
| Mobile layout |   PASS     | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L1 | Codex was used through an existing ChatGPT Plus plan instead of a free AI plan. This limitation is disclosed honestly. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->The main goal of this assignment was to create and publish my personal website using a documented vibe-coding workflow. I wanted to introduce myself, present my technical skills and interests, and provide information about my education and future career goals. I chose HTML, CSS and vanilla JavaScript because these technologies are simple, lightweight and suitable for static hosting. I also wanted my website to support Kazakh, Russian and English.

Before creating the website, I defined functional and non-functional requirements, user stories, acceptance criteria and privacy boundaries. I prepared a sitemap, desktop and mobile wireframes, and two UML diagrams. These activities helped establish a clear structure before implementation. I decided to use a dark minimalist design because it matches my personal interest in graphic design.

The first version generated by Codex contained all seven sections and the language-switching functionality. I preserved this version in commit e834e65 before making improvements. After opening the website in my browser, I noticed that the main heading was too large and the design needed a more personal element. I decided to add my portrait and reduce the heading size by approximately 30 percent. The portrait was also optimized from approximately 6.15 MB to 29.6 KB, which reduced the amount of data required to load the page.

Testing was an important part of the development process. The initial local testing produced fourteen successful results and two failures. The accessibility review identified a problem with the accessible name of the Home link. Another problem appeared when automated tests attempted to operate the section chooser using arrow keys. I manually checked the chooser in Chrome and confirmed that the arrow keys worked correctly. The accessibility issue was fixed, and subsequent axe scans reported zero violations. Local Lighthouse testing also demonstrated strong performance.

During refactoring, the English translation synchronization process was improved to reduce maintenance problems. The privacy test was corrected because its original assertion incorrectly treated an ordinary favicon request as a privacy failure. I retained the historical failed results to keep the development evidence transparent.

The agentic review helped identify additional improvements. I accepted suggestions related to keyboard accessibility, language switching and deployment verification. I preferred a simpler validation mechanism for the synchronization tool instead of adding unnecessary dependencies. I rejected dynamic dictionary loading because it would introduce additional complexity into a relatively small static website.

I personally reviewed all three language versions and confirmed that the portrait could be published. My friend also participated in an independent user test, which took ten seconds.

Finally, I uploaded the website to InfinityFree using a free subdomain. One deployment limitation was that the automated curl request returned an SSL connection error. I also used an existing ChatGPT Plus subscription, which did not meet the assignment's free-plan restriction, and this limitation was disclosed.

This assignment helped me understand that software development involves more than generating working code. Requirements, design, testing, privacy, documentation and verification are equally important. AI can accelerate development, but its suggestions still require human judgment and practical testing. In the future, I would like to add real projects to my portfolio, improve its content and measure the performance of the deployed website more thoroughly.
