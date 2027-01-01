"""Run after npm run build. Uses Python Playwright, with optional local axe-core."""
import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
WIDTHS = (1920, 1440, 1280, 1024, 768, 430, 390, 375, 320)
ROUTES = (
    "/", "/projects/", "/projects/professional/", "/projects/tenderlink-platform/",
    "/projects/personal/", "/projects/personal-finance-tracker-platform/", "/contact/",
)


class Files(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except ConnectionError:
            pass  # A route change may cancel a pending image.


# Check individual controls as well as the viewport. The outer shell clips overflow.
LAYOUT = """() => {
  // Closed disclosures may retain stale descendant geometry after a resize.
  // Check their summaries first, then explicitly lay out the expanded content.
  const problems = [];
  const inspect = () => {
    if (document.documentElement.scrollWidth > innerWidth) problems.push("document overflow");
    for (const element of document.querySelectorAll("h1,h2,h3,nav,summary,input,textarea,button,a[href]")) {
      if (element.closest(".tl-viewport, .sr-only, .skip-link, [hidden]")) continue;
      if (element.closest("details:not([open])") && !element.closest("summary")) continue;
      const r = element.getBoundingClientRect();
      if (r.width <= 2 || r.height <= 2) continue;
      if (r.left < -1 || r.right > innerWidth + 1) {
        problems.push(element.outerHTML.substring(0,120));
      }
    }
  };
  inspect();
  const closed = document.querySelectorAll("details:not([open])");
  if (closed.length) {
    closed.forEach(el => el.open = true);
    inspect();
    closed.forEach(el => el.open = false);
  }
  return [...new Set(problems)];
}"""

AUDIT = """async () => {
  const r = await axe.run({runOnly:{type:"tag",values:[
    "wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"
  ]}});
  return {
    version:r.testEngine.version, passed:r.passes.length,
    violations:r.violations.map(({id,nodes}) => ({id,targets:nodes.map(n=>n.target)})),
    review:r.incomplete.map(rule=>rule.id)
  };
}"""


def review(browser, name, origin, output, axe, motion):
    results = []
    for mode in ("dark", "light"):
        context = browser.new_context(reduced_motion="no-preference" if motion else "reduce", service_workers="block")
        context.route("**/*", lambda route: route.continue_()
                      if route.request.url.startswith(origin + "/") else route.abort())
        if mode == "light":
            context.add_init_script('localStorage.setItem("vite-ui-theme","light")')
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)
        for index, path in enumerate(ROUTES):
            page.set_viewport_size({"width": 1440, "height": 900})
            page.goto(origin + path)
            page.locator('[data-interactive="true"]').wait_for()
            expect(page.locator("main h1")).to_be_visible()
            expect(page.locator("html")).to_have_class(mode)
            if motion:
                page.wait_for_selector("#universe canvas[data-ready]",timeout=30000)
            if "tenderlink-platform" in path:
                expect(page.locator(".tl-viewport")).to_be_visible(timeout=15000)
            if axe:
                page.add_script_tag(path=axe)
            for width in WIDTHS:
                page.set_viewport_size({"width": width, "height": 844 if width < 768 else 900})
                page.evaluate("document.fonts.ready")
                page.evaluate("window.scrollTo(0, 0)")
                page.wait_for_timeout(160)
                row = dict(route=path, mode=mode, width=width, layout=page.evaluate(LAYOUT))
                if width in (390, 1440):
                    if motion:
                        page.wait_for_timeout(480)
                    row["scenes"] = page.locator("canvas[data-ready]").evaluate_all("els=>els.map(el=>el.dataset.scene)")
                    page.screenshot(path=output / f"{index}-{mode}-{width}.png")
                    if axe:
                        row["axe"] = page.evaluate(AUDIT)
                row["errors"] = errors.copy()
                errors.clear()
                results.append(row)
            (output / "review.json").write_text(json.dumps(
                dict(engine=name, version=browser.version, results=results), indent=2), encoding="utf8")
        context.close()
    failures = [r for r in results if r["layout"] or r["errors"] or r.get("axe", {}).get("violations")]
    print(f"{name} {browser.version}: {len(results)} checks, {len(failures)} flagged")
    if failures:
        raise AssertionError(f"See {output / 'review.json'}. First issue: {failures[0]}")


if __name__ == "__main__":
    args = argparse.ArgumentParser()
    args.add_argument("--engine", choices=["chrome", "firefox", "webkit"], default="chrome")
    args.add_argument("--axe", type=Path, help="Local axe.min.js file")
    args.add_argument("--motion", action="store_true", help="Allow full motion and exercise scene rendering")
    args.add_argument("--out", type=Path, default=ROOT / "node_modules/.cache/m13")
    options = args.parse_args()
    dest = options.out / options.engine
    dest.mkdir(parents=True, exist_ok=True)
    if not (DIST / "contact/index.html").is_file():
        raise SystemExit("Run npm run build first.")
    ThreadingHTTPServer.request_queue_size = 64
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Files, directory=str(DIST))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                engine = options.engine
                client = (pw.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"] if options.motion else []) if engine == "chrome"
                          else getattr(pw, engine).launch())
                review(client, engine, f"http://127.0.0.1:{server.server_port}", dest, options.axe, options.motion)
                client.close()
        finally:
            server.shutdown()
