"""Local home lab probe. Pass an earlier static export to compare warm browser runs."""
import argparse
import json
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright


class Plain(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except ConnectionError:
            pass


def measure(browser, host, w, h):
    context = browser.new_context(viewport=dict(width=w, height=h), has_touch=w==390,
                                  is_mobile=w==390, service_workers="block", reduced_motion="no-preference")
    context.route("**/*", lambda route: route.continue_()
                  if route.request.url.startswith(host + "/") else route.abort())
    page = context.new_page()
    page.add_init_script("""
        window.metrics = { cls: 0, events: [] };
        for (const type of ['layout-shift','largest-contentful-paint','event']) {
            new PerformanceObserver(list => {
                for (const e of list.getEntries()) {
                    if (type === 'layout-shift' && !e.hadRecentInput) metrics.cls += e.value;
                    if (type === 'largest-contentful-paint') metrics.lcp = e.startTime;
                    if (type === 'event' && e.interactionId) metrics.events.push(e.duration);
                }
            }).observe({type, buffered:true, durationThreshold:16});
        }
    """)
    page.goto(host)
    page.locator('[data-interactive="true"]').first.wait_for()
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(1600)
    result = page.evaluate("""async () => {
        const t = performance.now();
        for (let i=0;i<50;i++) {
            await new Promise(requestAnimationFrame);
            scrollTo({top:i*9,behavior:'instant'});
        }
        return {
            width: innerWidth,
            fps: Math.round(50000/(performance.now()-t)),
            bytes: performance.getEntriesByType('resource').reduce((a,r)=>a+r.encodedBodySize,0),
            tier: document.querySelector('canvas')?.dataset.quality || 'svg'
        };
    }""")
    page.get_by_role("button", name=re.compile("Choose theme")).press("Enter")
    page.wait_for_timeout(400)
    page.keyboard.press("Escape")
    page.wait_for_timeout(500)
    result.update(page.evaluate("metrics"))
    context.close()
    return result


if __name__ == "__main__":
    args = argparse.ArgumentParser()
    args.add_argument("--baseline", type=Path)
    args.add_argument("--out", type=Path, default=Path("node_modules/.cache/spatial/metrics.json"))
    options = args.parse_args()
    options.out.parent.mkdir(parents=True, exist_ok=True)
    ThreadingHTTPServer.request_queue_size = 64
    cases = {"current": Path("dist")}
    if options.baseline:
        cases["baseline"] = options.baseline
    records = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"])
        for name in ["current", *cases, *reversed(cases)]:
            with ThreadingHTTPServer(("127.0.0.1", 0), partial(Plain, directory=str(cases[name]))) as server:
                Thread(target=server.serve_forever, daemon=True).start()
                host = f"http://127.0.0.1:{server.server_port}"
                try:
                    for width, height in [(1440,900),(390,844)]:
                        row = measure(browser, host, width, height)
                        row["build"] = name if len(records)>=2 else "warmup"
                        print(row)
                        records.append(row)
                        options.out.write_text(json.dumps(records, indent=2))
                finally:
                    server.shutdown()
        browser.close()
