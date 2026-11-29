const { test, expect } = require("@playwright/test");
const { baseUrls } = require("./helpers/env");

const specialTitle = "Grüße \"Tempo\" 'Österreich'";
const specialTagline = 'No "Flash", <No Java>\nNo Websockets & No Bullsh*t';
const apostropheTagline = "It'd rather be fast!";

test.describe("TITLE and TAGLINE special characters", () => {
  test("modern page title supports umlauts and quotes", async ({ page }) => {
    await page.goto(`${baseUrls.standaloneNew}/index-modern.html`);
    await expect(page).toHaveTitle(`${specialTitle} - Free and Open Source Speedtest`);
    await expect(page.locator("main > h1")).toHaveText(specialTitle);
    const tagline = page.locator("main > p.tagline");
    await expect(tagline).toHaveJSProperty("textContent", specialTagline.replace("\n", ""));
    await expect(tagline.locator("br")).toHaveCount(1);
  });

  test("classic heading supports umlauts and quotes", async ({ page }) => {
    await page.goto(`${baseUrls.standaloneNew}/index-classic.html`);
    await expect(page.locator("h1").first()).toHaveText(specialTitle);
  });

  test("modern page tagline renders apostrophe correctly", async ({ page }) => {
    await page.goto(`${baseUrls.standaloneApostrophe}/index-modern.html`);
    await expect(page.locator("main > p.tagline")).toHaveText(apostropheTagline);
  });
});
