"""Optional post-build checks with Python Playwright and Chrome. Only serve dist/."""

import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def journey(browser, origin, mobile, reduced, light):
    context = browser.new_context(
        viewport={"width": 390 if mobile else 1440, "height": 844},
        reduced_motion="reduce" if reduced else "no-preference",
        is_mobile=mobile, has_touch=mobile, service_workers="block",
    )
    context.route("**/*", lambda route: route.continue_()
                  if route.request.url.startswith(origin + "/") else route.abort())
    if light:
        context.add_init_script('localStorage.setItem("vite-ui-theme", "light")')
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.add_init_script("""
        window.arrivals = 0;
        const animate = Element.prototype.animate;
        Element.prototype.animate = function(frames, options) {
            if (options?.id === "sg-arrival") window.arrivals++;
            return animate.call(this, frames, options);
        };
    """)

    def ready(environment):
        expect(page.locator("html")).to_have_attribute("data-environment", environment)
        expect(page.locator("html")).to_have_class("light" if light else "dark")
        expect(page.locator("main h1")).to_be_visible()
        if not reduced:
            rooms = {"museum":"museum", "personal":"studio", "professional":"atlas", "contact":"chamber"}
            expect(page.locator("#universe canvas[data-ready]")).to_have_attribute("data-scene",rooms[environment],timeout=25000)
            expect(page.locator("#universe canvas[data-ready]")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    page.goto(origin)
    page.locator('[data-interactive="true"]').wait_for()
    if not reduced:
        page.wait_for_selector("#universe canvas[data-ready]")
    page.locator(".home-primary").click()
    ready("museum")
    expect(page.locator("main")).to_be_focused()
    assert bool(page.evaluate("arrivals")) != reduced
    page.keyboard.press("Shift")
    assert not page.evaluate("document.getAnimations().some(a => a.id === 'sg-arrival')")

    page.locator("#professional summary").first.click()
    exhibit = page.locator("#personal .gallery-stage")
    exhibit.evaluate("el => el.scrollIntoView({block: 'center', behavior: 'instant'})")
    exhibit.focus()
    position = page.evaluate("scrollY")
    page.keyboard.press("Enter")
    ready("personal")

    def restored():
        ready("museum")
        expect(exhibit).to_be_focused()
        assert page.locator("#professional details").first.evaluate("el => el.open")
        assert abs(page.evaluate("scrollY") - position) < 6

    page.go_back()
    restored()
    page.go_forward()
    ready("personal")
    expect(page.locator('nav[aria-label="Breadcrumb"] a').first).to_be_in_viewport()
    page.locator('nav[aria-label="Breadcrumb"] a').first.click()
    restored()

    page.locator('#professional .gallery-stage').click()
    ready("professional")
    expect(page.locator(".tl-viewport")).to_be_visible()
    page.locator('a[href$="#engineering"]').first.click()
    expect(page.locator("#engineering")).to_be_in_viewport()
    page.reload()
    page.locator('[data-interactive="true"]').wait_for()
    expect(page.locator("#engineering")).to_be_in_viewport()

    if mobile:
        page.get_by_role("button", name="Open navigation menu").click()
        page.locator('.mobile-links a[href="/contact"]').click()
        expect(page.get_by_role("dialog")).to_have_count(0)
    else:
        page.locator('.primary-links a[href="/contact"]').click()
    ready("contact")
    expect(page.locator("main")).to_be_focused()
    expect(page.locator('.contact-direct a')).to_have_attribute("href", re.compile("^mailto:"))
    page.goto(origin + "/projects/personal-finance-tracker-platform/#capability-shared-costs")
    ready("personal")
    expect(page.locator('[data-interactive="true"] #capability-shared-costs')).to_be_in_viewport()
    assert not errors, errors
    context.close()


if __name__ == "__main__":
    dist = Path(__file__).resolve().parents[1] / "dist"
    if not (dist / "projects/index.html").is_file():
        raise SystemExit("Run npm run build first.")
    files = partial(StaticFiles, directory=str(dist))
    with ThreadingHTTPServer(("127.0.0.1", 0), files) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            host = f"http://127.0.0.1:{server.server_port}"
            chrome = pw.chromium.launch(channel="chrome",args=["--enable-unsafe-swiftshader"])
            for phone in (False, True):
                for light_mode in (False, True):
                    journey(chrome, host, mobile=phone, reduced=phone != light_mode, light=light_mode)
                    print(f"Passed with mobile={phone}, light={light_mode}")
            chrome.close()
        finally:
            server.shutdown()
