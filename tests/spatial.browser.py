"""Exercise the production export with Python Playwright and Chrome on loopback."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class Files(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except ConnectionError:
            pass


def exercise(browser, origin):
    errors = []

    def open_home(script="", block=False, reduced=False):
        context = browser.new_context(viewport={"width": 1366, "height": 820}, has_touch=True,
                                      reduced_motion="reduce" if reduced else "no-preference",
                                      service_workers="block")
        context.route("**/*", lambda route: route.continue_()
                      if route.request.url.startswith(origin + "/") else route.abort())
        if block:
            context.route("**/assets/Facility-*.js", lambda route: route.abort())
        page = context.new_page()
        page.on("pageerror", lambda error: errors.append(str(error)))
        if script:
            page.add_init_script(script)
        page.goto(origin)
        page.locator('[data-interactive="true"]').wait_for()
        return context, page

    ctx, page = open_home("""
        window.draws = 0;
        document.addEventListener('DOMContentLoaded',()=>document.documentElement.setAttribute('data-diagnostics',''));
        const draw = WebGL2RenderingContext.prototype.drawArrays;
        WebGL2RenderingContext.prototype.drawArrays = function(...args) {
            window.draws++;
            return draw.apply(this,args);
        };
    """)
    scene = page.locator('canvas[data-scene="facility"]')
    html = page.locator("html")
    expect(scene).to_be_visible(timeout=15000)
    assert page.evaluate("draws >= 6")
    page.touchscreen.tap(5, 330)
    expect(html).to_have_attribute("data-input", "touch")
    page.mouse.move(680, 400)
    expect(html).to_have_attribute("data-input", "mouse")
    page.keyboard.press("Tab")
    expect(html).to_have_attribute("data-input", "keyboard")
    page.emulate_media(reduced_motion="reduce")
    expect(scene).to_be_hidden()
    expect(page.locator("[data-board]").first).to_be_visible()
    page.emulate_media(reduced_motion="no-preference")
    expect(scene).to_be_visible(timeout=20000)
    scene.evaluate("""c=>{
        window.gl=c.getContext("webgl2");
        window.loss=gl.getExtension("WEBGL_lose_context");
        loss.loseContext();
    }""")
    expect(scene).to_be_hidden()
    expect(page.locator("[data-board]").first).to_be_visible()
    page.wait_for_timeout(250)
    page.evaluate("loss.restoreContext()")
    expect(scene).to_be_visible(timeout=20000)
    page.locator("#layer-security").evaluate("""e=>scrollTo({
      top:scrollY+e.getBoundingClientRect().top+e.offsetHeight/2-innerHeight*.54,behavior:'instant'
    })""")
    expect(page.locator("#layer-security")).to_have_attribute("data-current", "")
    page.locator("#contact").evaluate("e=>e.scrollIntoView({behavior:'instant'})")
    # This bay is also rendered. Demand mode must still settle at rest.
    scene.evaluate("e=>window.shared=e")
    page.wait_for_timeout(1900)
    draws = page.evaluate("draws")
    page.wait_for_timeout(450)
    assert page.evaluate("draws") == draws
    print("Signature",scene.get_attribute("data-stats"))
    page.evaluate("scrollTo({top:0,behavior:'instant'})")
    page.wait_for_function("n=>draws>n", arg=draws)
    page.locator(".home-primary").click()
    page.wait_for_selector('#universe canvas[data-scene="museum"]')
    expect(page.locator(".gallery-stage")).to_have_count(3)
    assert page.evaluate("shared === document.querySelector('canvas') && !shared.getContext('webgl2').isContextLost()")
    print("Museum",page.locator("#universe canvas").get_attribute("data-stats"))
    page.locator("#professional .gallery-stage").click()
    button = page.locator(".atlas-switch")
    expect(button).to_be_visible(timeout=15000)
    button.click()
    expect(page.locator(".tl-node[data-stage] img").first).to_be_visible()
    button.click()
    expect(page.locator('#universe canvas[data-scene="atlas"]')).to_be_visible()
    assert page.evaluate("shared === document.querySelector('canvas')")
    page.locator('[data-topic="human-assessments"]').click()
    expect(page.locator(".tl-map")).to_have_attribute("data-focus","human-assessments")
    page.locator(".tl-next > button").click()
    expect(page.locator(".tl-map")).to_have_attribute("data-focus","version-bound-evidence")
    page.locator(".spatial-controls button").last.click()
    page.locator(".tl-layers button").last.click()
    expect(button).to_be_visible(timeout=20000)
    page.goto(origin + "/projects/personal-finance-tracker-platform/#split-bill")
    page.wait_for_selector('#universe canvas[data-scene="studio"]')
    expect(page.locator(".share-wheel")).to_be_visible()
    page.locator('button[aria-label="Add a person"]').click()
    expect(page.locator(".ft-split")).to_have_attribute("data-shares","25000,25000,25000,25000")
    panel = page.locator(".ft-window > div:not([hidden])").first
    expect(panel).to_have_css("animation-name", "none")
    page.locator('.ft-apps a[href="#screenshots"]').click()
    expect(panel).to_have_css("animation-name", "unfold-app")
    page.emulate_media(reduced_motion="reduce")
    expect(page.locator('#universe canvas')).to_have_count(0)
    expect(panel).to_have_css("animation-name", "none")
    ctx.close()
    print("Hybrid input, motion preference, GPU loss, idle, disposal, gallery and atlas passed")

    for script, block, reduce in [
        ("HTMLCanvasElement.prototype.getContext=()=>null", False, False),
        ("Object.defineProperty(navigator,'deviceMemory',{value:1})", False, False),
        ("", True, False), ("", False, True)
    ]:
        ctx, page = open_home(script, block, reduce)
        page.wait_for_timeout(600)
        expect(page.locator("#universe canvas")).to_be_hidden()
        expect(page.locator("[data-board]").first).to_be_visible()
        expect(page.locator(".model-label")).to_have_count(6)
        page.locator('.model-label[href="#layer-api"]').press("Enter")
        expect(page.locator("#layer-api")).to_be_in_viewport()
        ctx.close()
    assert not errors, errors
    print("Unsupported GL, constrained memory, failed scene import and reduced motion passed")


if __name__ == "__main__":
    dist = Path(__file__).resolve().parents[1] / "dist"
    ThreadingHTTPServer.request_queue_size = 64
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Files, directory=str(dist))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                chrome = pw.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"])
                exercise(chrome, f"http://127.0.0.1:{server.server_port}")
                chrome.close()
        finally:
            server.shutdown()
