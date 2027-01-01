"""Optional local check with Python Playwright and Chrome. Run after npm run build."""

import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_form(browser, origin, path, width):
    context = browser.new_context(
        viewport={"width": width, "height": 880},
        reduced_motion="reduce",
        service_workers="block",
    )
    posts = []
    endpoint = "https://api.emailjs.com/api/v1.0/email/send"
    headers = {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type"}

    def intercept(route):
        request = route.request
        if request.url.startswith(origin + "/"):
            route.continue_()
        elif request.url == endpoint:
            if request.method == "OPTIONS":
                route.fulfill(status=200, headers=headers)
            else:
                # Leave this request pending until the test supplies its response.
                posts.append(route)
        else:
            route.abort()

    context.route("**/*", intercept)
    page = context.new_page()
    page.goto(origin + path)
    form = page.get_by_role("form", name="Contact form")
    name = form.get_by_label("Full Name")
    email = form.get_by_label("Email Address")
    message = form.get_by_label("Message", exact=True)
    submit = form.get_by_role("button")
    trap = form.locator('[name="botField"]')
    feedback = page.get_by_role("status").filter(has_text=re.compile("message", re.I))

    name.fill("x ")
    email.fill("invalid")
    message.fill("too short")
    submit.click()
    expect(name).to_be_focused()
    expect(form.locator('[aria-invalid="true"]')).to_have_count(3)
    assert not posts

    body = "An offline check for the contact form."
    name.fill("  Morgan Sample  ")
    email.fill("mock@example.com")
    message.fill(body)

    def set_trap(text):
        trap.evaluate("""(el, text) => {
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, text);
          el.dispatchEvent(new Event("input", { bubbles: true }));
        }""", text)

    expect(trap).to_be_hidden()
    set_trap("blocked")
    submit.click()
    expect(trap).to_have_attribute("aria-invalid", "true")
    assert not posts
    set_trap("")

    def pending(count):
        expect(submit).to_be_disabled()
        expect(form).to_have_attribute("aria-busy", "true")
        expect(message).not_to_be_editable()
        expect(feedback).to_contain_text("Sending")
        assert len(posts) == count
        assert posts[-1].request.post_data_json["template_params"] == {
            "from_name": "Morgan Sample", "from_email": "mock@example.com",
            "reply_to": "mock@example.com", "subject": "Portfolio contact from Morgan Sample",
            "message": body,
        }

    with page.expect_request(endpoint):
        form.evaluate("f => { f.requestSubmit(); f.requestSubmit(); }")
    pending(1)
    form.evaluate("f => f.requestSubmit()")
    posts[0].fulfill(status=503, headers=headers, body="Unavailable")
    expect(feedback).to_contain_text("Failed to send")
    expect(feedback.locator('a[href^="mailto:"]')).to_be_visible()
    expect(submit).to_have_text("Try again")
    expect(name).to_have_value("  Morgan Sample  ")
    expect(email).to_have_value("mock@example.com")
    expect(message).to_have_value(body)

    with page.expect_request(endpoint):
        submit.press("Enter")
    pending(2)
    posts[1].fulfill(status=200, headers=headers, body="OK")
    expect(feedback).to_contain_text("Message sent.")
    for field in [name, email, message]:
        expect(field).to_have_value("")
    expect(submit).to_be_enabled()
    assert len(posts) == 2
    context.close()
    print(f"{path} passed with mocked delivery")


if __name__ == "__main__":
    dist = Path(__file__).resolve().parents[1] / "dist"
    if not (dist / "contact/index.html").is_file():
        raise SystemExit("Run npm run build first.")
    files = partial(StaticFiles, directory=str(dist))
    with ThreadingHTTPServer(("127.0.0.1", 0), files) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            host = f"http://127.0.0.1:{server.server_port}"
            chrome = pw.chromium.launch(channel="chrome")
            check_form(chrome, host, "/contact/", 1440)
            check_form(chrome, host, "/#contact", 390)
            chrome.close()
        finally:
            server.shutdown()
