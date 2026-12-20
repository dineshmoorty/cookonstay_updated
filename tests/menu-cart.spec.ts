import { test, expect } from "@playwright/test";

test("menu search, category filter, add-to-bag, and bag persistence work", async ({ page }) => {
  await page.goto("/products");
  await page.evaluate(() => localStorage.removeItem("cookonstay_takeaway_bag_v1"));
  await page.reload();
  await page.waitForLoadState("networkidle");

  const search = page.getByRole("searchbox", { name: "Search menu items" });
  await search.fill("pongal");
  await expect(page.getByRole("heading", { name: "Ven Pongal", exact: true })).toBeVisible();

  await search.fill("");
  await page.getByRole("tab", { name: "Fresh Homemade Food" }).click();
  await expect(page.getByRole("heading", { name: "Fresh Homemade Food", exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Add Ven Pongal to takeaway bag" }).click();
  await expect(page.getByRole("status")).toContainText("Added Ven Pongal");

  await page.getByRole("button", { name: "Open takeaway bag" }).click();
  await expect(page.getByRole("dialog", { name: "Takeaway Bag" })).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Takeaway Bag" }).getByText("Ven Pongal")).toBeVisible();

  await page.getByRole("dialog", { name: "Takeaway Bag" })
    .getByRole("button", { name: "Increase Ven Pongal", exact: true })
    .click();
  await expect(page.getByRole("dialog", { name: "Takeaway Bag" })
    .getByText(/₹45 × 2/)).toBeVisible();

  const stored = await page.evaluate(() => localStorage.getItem("cookonstay_takeaway_bag_v1"));
  expect(stored).toContain("ven-pongal");

  await page.getByRole("button", { name: "Close takeaway bag" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Open takeaway bag" })).toContainText("2");
});
