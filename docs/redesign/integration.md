# Integration checks

This page records M12. For the current release, use the [4.0 quality review](handoff/README.md), which includes Lighthouse, browser coverage and the archive verification results.

## Reproduce the checks

Run the [local build and browser checks](static-hosting.md#build-assets-and-browser-checks) against the production export. The [navigation test](../../tests/navigation.browser.py) uses a directory-index HTTP server with no application fallback. It covers keyboard activation, motion preferences, interrupted arrival effects, the gallery's open notes and scroll offset, Back, Forward, the Projects breadcrumb, mobile menu focus and a Finance Tracker deep link. [Export tests](../../tests/export.test.mjs) check per-page assets, metadata, links, filename case, sitemap and the standalone error document.

For a failure check, block image and font requests, disable graphics and observer APIs, then open each route directly. Project titles, original company initials, the workflow links and direct email should remain readable. In a separate pass delay the Projects module, follow the Contact link and release the response. The last selected page should remain active. Blocking the Projects module on a fresh visit should leave the static directory and retry action. Blocking just the engineering canvas should leave usable links into the case study.

## Local resource measurements

The comparison uses Chrome at 1440 × 900 with reduced motion, a plain local HTTP server and external requests blocked. Figures are decimal kilobytes of decoded JavaScript, CSS, images and fonts requested on direct entry. They exclude HTML, later user interactions and browser extensions. Image requests depend on viewport size and lazy-loading thresholds. Transfer sizes on a production host will also depend on HTTP compression and caching.

| Page | M11 kB | M12 kB | Reduction |
| --- | ---: | ---: | ---: |
| Home | 3,356 | 819 | 76% |
| Projects | 7,632 | 969 | 87% |
| Professional Projects | 1,517 | 631 | 58% |
| TenderLink | 1,560 | 682 | 56% |
| Personal Projects | 1,556 | 670 | 57% |
| Finance Tracker | 1,555 | 687 | 56% |
| Contact | 1,541 | 742 | 52% |

The museum requested 330 kB of images after the change, down from 6,764 kB. The homepage requested 124 kB instead of 2,541 kB. [The exporter](../../build/export.mjs) uses Sharp to generate smaller PNGs from existing source files. It also leaves legacy loading artwork, videos and unused image assets out of the upload. The archive dropped from 27,282,012 to 1,928,091 bytes. The original assets remain in the repository.

Separate CSS and JavaScript entries keep unrelated pages out of initial loads. The shared main script fell from 165.98 to 118.29 kB gzip. Home and Contact both load the form, and EmailJS still loads only for a valid submission. The initial Finance Tracker overview requested no screenshot files. Chrome's resource list showed just the matched page entry on each of the seven routes at both 1440 × 900 and 390 × 844.

## Timing limitations

The final local run reported initial layout shift below 0.01 for both case studies at the two tested widths. The desktop contact form still shifts when it replaces the email fallback (0.065 observed). These are short startup samples.

Desktop homepage Largest Contentful Paint varied. The seven-page run measured 3.16 seconds on Home, above the 2.5-second target. Two separate follow-up readings were 1.23 and 0.53 seconds. A third produced no reading in the sampling window. Keep the homepage on the M13 review list. These local samples do not establish a field score. Lighthouse, interaction latency and production-host measurements remain unverified.
