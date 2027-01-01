"""Check standalone exported documents on a plain directory server, including no-script loads."""

import argparse
import tempfile
import urllib.error
import urllib.request
from urllib.parse import quote
from zipfile import ZipFile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1] / "dist"
ROUTES = ["/", "/projects/", "/projects/professional/", "/projects/tenderlink-platform/",
          "/projects/personal/", "/projects/personal-finance-tracker-platform/", "/contact/"]


class Static(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, *args):
        try:
            super().copyfile(*args)
        except ConnectionError:
            pass


def check_http(origin):
    for file in ROOT.rglob("*"):
        if file.is_file():
            url = origin + "/" + quote(file.relative_to(ROOT).as_posix())
            with urllib.request.urlopen(url) as response:
                assert response.status == 200 and response.read() == file.read_bytes(), url
                if file.suffix == ".js":
                    assert response.headers.get_content_type() in ("text/javascript", "application/javascript"), url
                if file.suffix == ".css":
                    assert response.headers.get_content_type() == "text/css", url
    for path in ROUTES:
        doc = (ROOT / path.strip("/") / "index.html").read_bytes()
        for url in dict.fromkeys([path.rstrip("/"), path, path+"index.html"]):
            with urllib.request.urlopen(origin+url) as response:
                assert response.status == 200 and response.read() == doc, url
    for missing in ["/projects/does-not-exist", "/assets/does-not-exist.js"]:
        try:
            urllib.request.urlopen(origin+missing)
            raise AssertionError("Missing URL returned content: "+missing)
        except urllib.error.HTTPError as error:
            assert error.code == 404
    print("All files, scripts, styles, directory indexes, redirects and missing paths passed")


def check_browser(browser, origin, scripted, width):
    ctx = browser.new_context(viewport=dict(width=width,height=845), java_script_enabled=scripted,
                              reduced_motion="reduce", service_workers="block")
    ctx.route("**/*",lambda route: route.continue_() if route.request.url.startswith(origin+"/") else route.abort())
    p = ctx.new_page()
    errors = []
    p.on("pageerror",lambda error: errors.append(str(error)))
    p.on("response",lambda r: errors.append(r.url) if r.status>=400 else None)

    def verify(path):
        expect(p.locator("link[rel=canonical]")).to_have_attribute("href","https://www.sgengineered.in"+path)
        expect(p.locator("main h1")).to_be_visible()
        p.locator('[data-interactive="'+str(scripted).lower()+'"]').first.wait_for(state="attached")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"), path
        assert not errors, errors

    for path in ROUTES:
        p.goto(origin+path.rstrip("/"))
        verify(path)
        p.reload()
        verify(path)
    for path in ROUTES[-2::-1]:
        p.go_back()
        verify(path)
    for path in ROUTES[1:]:
        p.go_forward()
        verify(path)
    for path in ROUTES:
        p.goto(origin+path+"index.html")
        verify(path)
    for index,mark in [(0,"contact"),(1,"major-projects"),(1,"static"),(3,"engineering"),(5,"capability-shared-costs")]:
        p.goto(origin+ROUTES[index].rstrip("/")+"#"+mark)
        verify(ROUTES[index])
        expect(p.locator("#"+mark)).to_be_in_viewport()
    if scripted:
        p.goto(origin+"/projects/")
        verify("/projects/")
        actions=p.locator(".resume-actions a")
        assert actions.first.get_attribute("href")==actions.nth(1).get_attribute("href")
        with p.expect_download() as result:
            actions.first.click()
        assert result.value.path().read_bytes().startswith(b"%PDF")
        p.emulate_media(media="print")
        for route in [ROUTES[3],ROUTES[5]+"?view=article#case-study"]:
            p.goto(origin+route)
            p.locator('[data-interactive="true"]').first.wait_for(state="attached")
            expect(p.locator(".project-page details").first.locator("summary + *")).to_be_visible()
            assert p.pdf(format="A4").startswith(b"%PDF")
        p.emulate_media(media="screen")
        print("Resume PDF download, print link and both case study print layouts passed")
    p.goto(origin+"/404.html")
    expect(p.locator("h1")).to_have_text("404")
    assert not errors, errors
    print("Direct access, refresh, history, fragments, canonical URLs and headers passed",scripted,width)
    ctx.close()


def exercise(directory):
    ThreadingHTTPServer.request_queue_size = 64
    with ThreadingHTTPServer(("127.0.0.1",0),partial(Static,directory=str(directory))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        host=f"http://127.0.0.1:{server.server_port}"
        try:
            check_http(host)
            with sync_playwright() as pw:
                chrome=pw.chromium.launch(channel="chrome")
                check_browser(chrome,host,True,1366)
                check_browser(chrome,host,False,320)
                chrome.close()
        finally:
            server.shutdown()


if __name__=="__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--archive", type=Path, help="Serve an isolated extraction and compare responses to dist")
    archive = parser.parse_args().archive
    if archive:
        with tempfile.TemporaryDirectory() as stage, ZipFile(archive) as release:
            paths = sorted(f.relative_to(ROOT).as_posix() for f in ROOT.rglob("*") if f.is_file())
            if sorted(release.namelist()) != paths:
                raise ValueError("The ZIP must contain exactly the dist files at its root")
            for name in paths:
                content = (ROOT / name).read_bytes()
                if release.getinfo(name).file_size != len(content) or release.read(name) != content:
                    raise ValueError("Unexpected ZIP content: "+name)
                release.extract(name, stage)
            exercise(stage)
    else:
        exercise(ROOT)
