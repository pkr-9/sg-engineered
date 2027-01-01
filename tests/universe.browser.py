"""Collect sequential Chrome evidence and renderer counters from the production export."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

OUT = Path("node_modules/.cache/universe/proof")
OUT.mkdir(parents=True, exist_ok=True)


class Local(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except ConnectionError:
            pass


def capture(browser, origin):
    context = browser.new_context(viewport=dict(width=1360, height=820), has_touch=True,
                                  reduced_motion="no-preference", service_workers="block")
    context.route("**/*", lambda r: r.continue_() if r.request.url.startswith(origin+"/") else r.abort())
    context.add_init_script("""document.addEventListener('DOMContentLoaded',
        ()=>document.documentElement.setAttribute('data-diagnostics',''))""")
    p = context.new_page()
    errors, frames = [], {}
    p.on("pageerror", lambda error: errors.append(str(error)))

    def ready(room):
        p.wait_for_selector('#universe canvas[data-scene="'+room+'"][data-stats]')
        p.evaluate("document.fonts.ready")
        assert p.evaluate("!window.first || window.first===document.querySelector('#universe canvas')")

    def record(name, selector=None, block="center"):
        if selector:
            p.locator(selector).first.evaluate("(e,b)=>e.scrollIntoView({block:b,behavior:'instant'})", block)
        p.wait_for_timeout(1150)
        p.screenshot(path=OUT/(name+".png"))
        data=json.loads(p.locator("#universe canvas").get_attribute("data-stats"))
        assert data["triangles"]>0 and data["meshes"]>0 and data["calls"]>0
        frames[name]=data
        print(name,data["id"],data["calls"],data["triangles"],round(data["step"],2))
        (OUT/"render.json").write_text(json.dumps(frames,indent=2))

    p.goto(origin)
    ready("facility")
    p.evaluate("window.first=document.querySelector('#universe canvas')")
    record("entrance")
    for name,sel in [("portrait","#architecture"),("assembly","#layer-security"),
                     ("career",".career-list>li"),("bench","#workflow"),
                     ("gateway1",".project-pair article"),("gateway2",".project-pair article+article"),
                     ("signature",".signature-line")]:
        record(name,sel)
    assert frames["signature"]["position"][2]<-90
    record("reverse",".home-intro")
    p.locator(".home-primary").click()
    ready("museum")
    record("museum")
    record("links","#professional")
    record("ledger","#personal")
    record("prototypes","#prototypes")
    p.locator("#professional .gallery-stage").click()
    ready("atlas")
    p.locator(".tl-node").first.wait_for()
    record("atlas")
    record("nodes",".tl-map")
    # At this viewport the middle label sits at (997, 415). The gaps
    # between the raised equipment above it are intentionally not clickable.
    p.mouse.move(997,415)
    expect(p.locator("#universe")).to_have_attribute("data-ray",'.tl-node[data-topic="human-assessments"]')
    p.mouse.click(997,415)
    expect(p.locator(".tl-map")).to_have_attribute("data-focus","human-assessments")
    record("selected",".tl-inspector")
    p.locator(".tl-next > button").click()
    record("related",".tl-inspector")
    p.locator('.tl-next a').click()
    expect(p.locator("#version-bound-evidence")).to_have_attribute("open","")
    record("decisions","#version-bound-evidence","start")
    p.locator('#tender-discovery summary').click()
    record("workflow","#tender-discovery","start")
    p.locator('nav[aria-label=Breadcrumb] a').first.click()
    ready("museum")
    p.locator("#personal .gallery-stage").click()
    ready("studio")
    record("studio")
    p.locator('.ft-intro a[href$="#workspace"]').click()
    record("dock","#workspace","start")
    p.locator('.ft-apps a[href="#scenarios"]').click()
    p.locator('button[aria-label="Add a person"]').click()
    record("shares")
    p.locator('.ft-intro a[href*="article"]').click()
    record("story","#overview","start")
    record("worked","#split-bill","start")
    record("coverage","#testing","start")
    p.locator('.primary-links a[href="/contact"]').click()
    ready("chamber")
    record("approach")
    p.locator('.approach').click()
    record("contact",".contact-panel")
    p.set_viewport_size(dict(width=390,height=844))
    p.goto(origin+"/projects/tenderlink-platform/")
    ready("atlas")
    p.locator(".tl-node").first.wait_for()
    record("phone-atlas")
    p.touchscreen.tap(195,232)
    expect(p.locator(".tl-sheet")).to_be_visible()
    expect(p.locator(".tl-map")).to_have_attribute("data-focus","human-assessments")
    p.keyboard.press("Escape")
    expect(p.locator(".tl-sheet")).to_be_hidden()
    p.set_viewport_size(dict(width=844,height=390))
    record("landscape")
    assert not errors, errors
    context.close()


if __name__=="__main__":
    ThreadingHTTPServer.request_queue_size=64
    with ThreadingHTTPServer(("127.0.0.1",0),partial(Local,directory="dist")) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(channel="chrome",args=["--enable-unsafe-swiftshader"])
                capture(browser,"http://127.0.0.1:"+str(server.server_port))
                browser.close()
        finally:
            server.shutdown()
