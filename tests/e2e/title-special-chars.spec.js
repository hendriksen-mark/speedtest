const { test, expect } = require("@playwright/test");
const { baseUrls } = require("./helpers/env");

const specialTitle = "Grüße \"Tempo\" 'Österreich'";
const specialTagline = 'No "Flash", <No Java>\nNo Websockets & No Bullsh*t\nhttp://192.168.1.2:8084';
const apostropheTagline = "It'd rather be fast!";

test.describe("TITLE and TAGLINE special characters", () => {
  test("modern page title supports umlauts and quotes", async ({ page }) => {
    await page.goto(`${baseUrls.standaloneNew}/index-modern.html`);
    await expect(page).toHaveTitle(`${specialTitle} - Free and Open Source Speedtest`);
    await expect(page.locator("main > h1")).toHaveText(specialTitle);
    const tagline = page.locator("main > p.tagline");
    await expect(tagline).toHaveJSProperty("textContent", specialTagline.split("\n").join(""));
    await expect(tagline.locator("br")).toHaveCount(2);
    await expect(tagline.locator("a")).toHaveAttribute("href", "http://192.168.1.2:8084");
    await expect(tagline.locator("a")).toHaveAttribute("target", "_blank");
    await expect(tagline.locator("a")).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("classic heading supports umlauts and quotes", async ({ page }) => {
    await page.goto(`${baseUrls.standaloneNew}/index-classic.html`);
    await expect(page.locator("h1").first()).toHaveText(specialTitle);
  });

  test('stability page title and heading use TITLE', async ({ page }) => {
    await page.goto(`${baseUrls.standaloneNew}/stability.html`);
    await expect(page).toHaveTitle(`${specialTitle} - Stability Test`);
    await expect(page.locator('h1').first()).toHaveText(`${specialTitle} - Stability Test`);
  });

  test('modern page tagline renders apostrophe correctly', async ({ page }) => {
    await page.goto(`${baseUrls.standaloneApostrophe}/index-modern.html`);
    await expect(page.locator("main > p.tagline")).toHaveText(apostropheTagline);
  });
});
