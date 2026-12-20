import { test, expect } from "@playwright/test";

test("COT checkout confirms an item and clears the persisted bag", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-21T20:00:00+05:30") });
  await page.goto("/");
  await page.evaluate(() => localStorage.removeItem("cookonstay_takeaway_bag_v1"));
  await page.goto("/order?product=idly");

  await expect(page.getByRole("heading", { name: "1. Pickup & Contact Details" })).toBeVisible();
  await expect(page.getByText("Loading your takeaway bag...")).toBeHidden({ timeout: 10_000 });
  await expect(page.getByRole("complementary").getByText("Idly", { exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "Cash on Takeaway (COT)" }).click();
  await expect(page.getByRole("button", { name: /Confirm Cash on Takeaway Order/ })).toBeEnabled();

  await page.getByLabel("Full Name *").fill("Test Customer");
  await page.getByLabel("Mobile / WhatsApp *").fill("9876543210");
  await page.getByLabel("Kitchen / Packing Note (optional)").fill("Playwright test order");

  await page.getByRole("button", { name: /Confirm Cash on Takeaway Order/ }).click();

  await expect(page.getByText("Takeaway Order Confirmed")).toBeVisible();
  await expect(page.getByText("Thank you, Test Customer!")).toBeVisible();
  await expect(page.getByText(/COT · Pay ₹/, { exact: false }).first()).toBeVisible();

  await expect.poll(() =>
    page.evaluate(() => localStorage.getItem("cookonstay_takeaway_bag_v1"))
  ).toBe("[]");
});

test("checkout rejects an empty bag and invalid contact details", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-21T20:00:00+05:30") });
  await page.goto("/");
  await page.evaluate(() => localStorage.removeItem("cookonstay_takeaway_bag_v1"));
  await page.goto("/order");

  await page.getByRole("button", { name: "Cash on Takeaway (COT)" }).click();
  await page.getByRole("button", { name: /Confirm Cash on Takeaway Order/ }).click();
  await expect(page.getByText("Please add at least one item to your takeaway bag first."))
    .toBeVisible();

  await page.goto("/order?product=idly");
  await page.getByRole("button", { name: "Cash on Takeaway (COT)" }).click();
  await page.getByLabel("Full Name *").fill("A");
  await page.getByLabel("Mobile / WhatsApp *").fill("123");
  await page.getByRole("button", { name: /Confirm Cash on Takeaway Order/ }).click();
  await expect(page.getByText("Please enter your full name for the pickup token.", { exact: true }))
    .toBeVisible();
});
