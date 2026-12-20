import { test, expect } from "@playwright/test";

const indexedPages = [
  "/",
  "/products",
  "/story",
  "/privacy-policy",
  "/terms-and-conditions",
  "/refund-policy",
];

test("public pages expose canonical, title, and description metadata", async ({ page }) => {
  for (const path of indexedPages) {
    await page.goto(path);

    await expect(page.locator("head title")).not.toBeEmpty();
    await expect(page.locator('head meta[name="description"]')).toHaveAttribute(
      "content",
      /.+/
    );
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://www.cookonstay.com${path === "/" ? "" : path}`
    );
  }
});

test("checkout is excluded from indexing and crawlers see the sitemap", async ({ page, request }) => {
  await page.goto("/order");
  await expect(page.locator('head meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/
  );

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  const robotsText = await robots.text();
  expect(robotsText).toContain("Sitemap: https://www.cookonstay.com/sitemap.xml");
  expect(robotsText).toContain("Disallow: /order");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const sitemapText = await sitemap.text();
  expect(sitemapText).toContain("<loc>https://www.cookonstay.com</loc>");
  expect(sitemapText).toContain("<loc>https://www.cookonstay.com/products</loc>");
});
