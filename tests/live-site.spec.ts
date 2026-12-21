import { test, expect } from "@playwright/test";

const liveBaseUrl = "https://www.cookonstay.com";

test.describe("Live CookOnStay domain", () => {
  test("home page renders and exposes valid SEO metadata", async ({ page }) => {
    const pageErrors: string[] = [];
    const failedRequests: string[] = [];

    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("requestfailed", (request) => {
      failedRequests.push(`${request.url()} — ${request.failure()?.errorText}`);
    });

    const response = await page.goto(liveBaseUrl, { waitUntil: "networkidle" });
    expect(response?.status()).toBeLessThan(400);
    await expect(page).toHaveTitle(/.+/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      liveBaseUrl
    );
    await expect(page.locator("body")).not.toBeEmpty();
    expect(pageErrors).toEqual([]);
    expect(failedRequests.filter((entry) => entry.includes("_next")).slice(0, 10)).toEqual([]);
  });

  for (const path of ["/", "/menu", "/catering", "/about", "/contact"]) {
    test(`${path} responds successfully`, async ({ page }) => {
      const response = await page.goto(`${liveBaseUrl}${path}`, {
        waitUntil: "domcontentloaded",
      });
      expect(response?.status()).toBeLessThan(400);
      await expect(page.locator("body")).not.toBeEmpty();
    });
  }

  test("robots and sitemap are available", async ({ request }) => {
    const robots = await request.get(`${liveBaseUrl}/robots.txt`);
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("Sitemap:");

    const sitemap = await request.get(`${liveBaseUrl}/sitemap.xml`);
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("<urlset");
  });

  test("homepage is usable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(liveBaseUrl, { waitUntil: "networkidle" });
    await expect(page.locator("body")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();

    const horizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(horizontalOverflow).toBe(false);
  });
});
