import { test, expect } from "@playwright/test";

const pages = [
  { path: "/", heading: "Homemade Goodness" },
  { path: "/products", heading: "Our Homemade Favourites" },
  { path: "/story", heading: "It Feels Like Home" },
  { path: "/order", heading: "Place Your Takeaway Order" },
  { path: "/privacy-policy", heading: "Privacy Policy" },
  { path: "/terms-and-conditions", heading: "Terms & Conditions" },
  { path: "/refund-policy", heading: "Refund & Cancellation Policy" },
];

test.describe("Public routes", () => {
  for (const route of pages) {
    test(`${route.path} loads successfully`, async ({ page }) => {
      const pageErrors: string[] = [];
      page.on("pageerror", (error) => pageErrors.push(error.message));

      const response = await page.goto(route.path);
      expect(response?.status()).toBeLessThan(400);
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toContainText(route.heading);
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
      expect(pageErrors).toEqual([]);
    });
  }

  test("mobile navigation opens and reaches menu", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
    await page.waitForTimeout(1000);
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Menu" }).click();
    await expect(page).toHaveURL(/\/products$/);
  });
});
