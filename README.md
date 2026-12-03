# Set Default Search Engine landing page

Static English/Russian landing page for the Set Default Search Engine Chrome extension.
GitHub Pages deploys the `main` branch from the repository root. The site
uses `index.html`, `style.css`, `script.js`, and `assets/` directly; there
is no build step.

Live URL: https://defaultsearch.online/

## Official search provider endpoint

`/search/` is the owned HTTPS route registered by the extension through
`chrome_settings_overrides.search_provider`. The packaged extension content script
reads its locally saved engine and routes the query to a fixed provider URL.
The website alone cannot read extension preferences: if the extension is disabled
or unavailable, this page offers a manual search form instead of silently choosing.

`search/search-config.js` must be byte-identical to `extension/search-config.js`
in the extension repo. The endpoint has no third-party JS, analytics or remote
fonts, and uses `no-referrer`. The request still reaches GitHub Pages, so the
query/connection-data handling is disclosed in the privacy policy.

Deploy this page before distributing the corrected extension. Store review is a
separate action requiring explicit product-owner approval; deployment of this
website is not a request for store submission.

Preview locally: `python3 -m http.server 8765 --directory .`
Open http://localhost:8765/. The demo does not change browser search settings.
Language follows the browser (Russian or English fallback) and can be changed manually.

## Uninstall feedback

The custom `/feedback/` page posts the collected reason, comment and extension
version into the product-specific Set Default Search Engine Google Form:
https://docs.google.com/forms/d/e/1FAIpQLScqTc9bphTqdqbebBUf3nhUiXYUGx1yVJu7PQ_41gkM_9Xy6A/viewform

The verified paragraph entry is `entry.1145454522`. Users fill only the custom
form. Google then displays the product-specific recorded-response confirmation.
Responses can be reviewed in the new form's Responses tab. The recipient mailbox
is not embedded in the frontend; email notifications depend on Google Forms settings.
No server-side relay is used.

Tests: `node --test tests/feedback.test.cjs`.

Tests: `node --test tests/*.cjs`.

The 0.4.1 packaged disclosure must be confirmed before automatic onward routing.
This does not prevent Chrome's initial query-bearing request to this hosted page.
The privacy policy explains that limit and states Limited Use compliance.
