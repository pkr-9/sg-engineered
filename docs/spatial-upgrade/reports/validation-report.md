# Spatial validation

The local static export was tested on Windows. Read [recorded measurements](measurements.json) alongside this report. The two input file hashes matched the pre-upgrade working tree. Finance Tracker already contained the user's changes at baseline. The earlier deployment archive was left intact.

## Reproduce the checks

After installing dependencies in a fresh checkout, use the repository root. The build generates the static output and runs the export tests automatically. Browser checks require local Python Playwright and Chrome. Install the corresponding Playwright engines when testing Firefox and WebKit. Supply a local axe-core script to include the automated accessibility checks.

```sh
npx tsc --noEmit -p tsconfig.app.json
npx tsc --noEmit -p tsconfig.node.json
npm run lint
npm test
npm run build
python tests/spatial.browser.py
python tests/navigation.browser.py
python tests/contact.browser.py
python tests/quality.browser.py --engine chrome --motion --out node_modules/.cache/spatial --axe path/to/axe.min.js
python tests/quality.browser.py --engine firefox --out node_modules/.cache/spatial
python tests/quality.browser.py --engine webkit --out node_modules/.cache/spatial
python tests/spatial.metrics.py --baseline path/to/saved/export
```

The last argument is optional. For a comparable baseline save the previous build outside dist before rebuilding. The scripts serve local files on loopback and block external browser requests. The Chrome graphics checks permit SwiftShader for local testing. Never enable test browser flags on the server.

## Results

| Check | Observed result |
| --- | --- |
| TypeScript and lint | Both configurations passed. ESLint had zero errors and eight existing Fast Refresh warnings. Browserslist and experimental type stripping notices remain. |
| Node tests | 17 passed, including hardware hints, sustained pressure and finite geometry. |
| Export | 16 passed. Seven canonical pages, a separate 404, local assets, metadata, required text and accessible static fallbacks. |
| Direct HTTP | Seven slash and directory variants and explicit indexes returned the corresponding document on a plain file server. A missing project returned 404. Chrome checked refresh, history, headings, canonicals, old anchors and bookmarks with scripts at 1366 and without scripts at 320. |
| Browser matrix | Chrome 160.0.8195.45 with motion allowed, Firefox 146.0.1 and WebKit 26.0 with reduced motion. Each completed 7 routes × 2 themes × 9 widths. No flagged layout, page error or HTTP failures in 378 cases. The widths were 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px. |
| Navigation | Four desktop and phone journeys across both palettes and motion states. Focus, history, expanded notes, scroll position, gallery return, canceled transitions, refresh and direct topic links passed. |
| Input and fallback | Tested switching touch, mouse and keyboard in one session, live reduced motion, dynamic size, observer exit and return, forced context loss and recovery, resource disposal, blocked graphics module, missing GL and constrained memory. Synthetic timing sequences exercised quality reduction. |
| Touch | At 844 × 390 and 768 × 1024, tapped a layer link, museum disclosure, atlas topic and sheet, SG/OS app and contact field. No horizontal page overflow or browser errors observed. |
| Forms and documents | Both contact surfaces passed validation, duplicate submission protection, mocked failure, preserved values, retry and mocked success. Downloaded the local résumé PDF and checked creation of the print frame. Verified article and browser print state changes. External links and project access destinations were checked locally. |
| Accessibility | axe-core 4.14.1 found zero violations in 28 Chrome scans at 1440 and 390 in both themes. It requested review for contrast in 28 scans and ARIA values in 16. Layered backgrounds and transient controls require manual judgment. Keyboard journeys exercised menus, native anchors, inspector focus and app return. No WCAG certification is implied. |

The matrix checks document width and visible headings, summaries, links, buttons and fields, including expanded disclosures. The intentionally pannable map is checked separately. A complementary Chrome sample compared text colors to actual backgrounds at 1,326 line centers across both themes in still mode, including eight homepage positions. The lowest ratios were 4.708 for 1,074 normal samples and 4.946 for 252 large samples, above their respective 4.5 and 3 thresholds. These samples do not cover every animated pixel or assistive technology.

The ARIA review involved Radix dialog triggers whose targets mount when opened. In follow-up mobile checks the navigation, collection and company triggers resolved to the corresponding open dialog, moved focus inside, and restored focus on Escape. The full browser matrix preceded the final window-animation and map count style refinements. Follow-up checks covered the changed workspace and atlas at 1440 and 390, plus another production build, static checks and direct HTTP route checks. A regression test now distinguishes application launches from nested SG/OS links. Chrome can lose the CSS fragment target when the static article is replaced during hydration, so the workspace reads the route fragment directly.

## Performance

Chrome on loopback used fresh contexts within one browser, no network throttling, software WebGL available and a fixed 50-frame scroll. The before build is the redesigned working tree immediately before 3.0. After one warmup for each size the harness ran current, baseline, baseline, current. Each cell summarizes two measurements. Bytes exclude the HTML document. Event samples cover opening and closing the theme menu by keyboard.

| Page and viewport | LCP in ms | CLS | Sampled fps | Largest recorded event in ms | Encoded resource bytes |
| --- | --- | --- | --- | --- | --- |
| Before, 1440 × 900 | 464–588 | 0.00042–0.00063 | 62 | 48 | 681459 |
| 3.0, 1440 × 900 | 392–444 | 0.00042 | 61–62 | 72 | 709042 |
| Before, 390 × 844 | 336–520 | 0 | 62 | 56 | 681459 |
| 3.0, 390 × 844 | 348–560 | 0 | 62 | 56 | 709042 |

The homepage loaded about 27.6 kB more resources during this probe. Idle startup and skipping unrelated keyboard redraws followed an initial theme event of 240 ms. The desktop warmup was slower at 4420 ms LCP and 22 sampled fps, outside the performance targets. The phone warmup was 612 ms and 61 fps. The earlier separate baseline desktop warmup reached 3168 ms. First-run measurements vary substantially on this machine. These are small lab samples. Animation callbacks are not a GPU presentation trace. Field INP, production LCP, real-device GPU performance and network behavior remain unmeasured.

## Visual review and limits

See the [before and after comparison](comparison.webp), [homepage chapters](homepage.webp) and [environment details](environments.webp). The sheets use actual captures from implementation and production checks at representative scroll positions. Some corresponding frames use different scroll positions or application states to expose the relevant scene. Review included both palettes, compact and desktop headers, initial and separated stack positions, capability notes, both project openings, history, process, credentials and contact. The inspection led to corrections to museum normals and mounts, duplicate atlas connections and SG/OS animation specificity.

A physical tablet or phone, hardware GPU, native screen reader, physical printer, production account, real EmailJS delivery, live external destinations and the shared host were not tested. Browser emulation cannot establish those outcomes. The static 404 file is present. Serving it for unknown URLs depends on the host's error-document settings.
