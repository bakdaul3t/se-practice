# Bakdaulet Malik’s portfolio

A single-page portfolio with seven sections in Kazakh, Russian and English. It starts in English. The page uses native HTML controls, CSS, vanilla JavaScript modules and system fonts.

## Run locally

From this directory run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. Serve the files over HTTP so the browser can load the modules. No build or installation is needed.

## Updating English copy

Edit `lang/en.js`, then run `node ../tools/sync-english.mjs` from this directory to refresh the English HTML. Visitors without JavaScript can read all seven sections and use the section links.

## Deployment

Upload index.html, styles.css, portfolio.js and the lang and assets directories together to the free InfinityFree subdomain’s document root. Enable HTTPS and verify the public URL, deep links, language changes and contact destination on the host. These are deployment instructions; the prototype has not been deployed by Codex.

### CP5 public-site checks (pending)

- Open the HTTPS URL in a fresh browser session. Check that portfolio.js and all three lang modules return successful responses with JavaScript MIME types and no module-loading errors.
- From Projects, switch through Kazakh, Russian and English. Check the section, focused language control, title, description and page language each time.
- Submit the chooser empty in each language, then choose Skills. Verify localized feedback, the fragment and heading focus. Record the public URL, observed results and environment after deployment.

## Content and licences

Project entries await author confirmation. Contact is a plain GitHub link. Language selection stays in page memory. The prototype bundles no third-party templates, fonts, libraries or icons. Bakdaulet Malik confirms ownership of the portrait rights and approves its public display on this portfolio.
