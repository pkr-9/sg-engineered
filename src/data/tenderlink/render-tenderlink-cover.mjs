import { chromium } from "@playwright/test";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(resolve("docs/portfolio/tenderlink-cover.svg")).href);
  await page.screenshot({ path: ".tools/tenderlink-cover-preview.png" });
  console.log("Rendered cover at 1600 x 900.");
} finally {
  await browser.close();
}
