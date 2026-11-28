import { expect, test } from "@playwright/test";

test("renders the auction shell and opens the mobile menu", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Auction House/);
  await expect(page.getByRole("main")).toContainText("Good equipment");
  await expect(page.getByRole("link", { name: "Lenovo ThinkStation P620" })).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole("button", { name: "Open navigation menu" });
  await menu.click();
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
});

test("navigates from catalog to auction detail", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Lenovo ThinkStation P620" }).click();
  await expect(page).toHaveURL(/auctions\/thinkstation-p620/);
  await expect(page.getByRole("heading", { name: "Lenovo ThinkStation P620" })).toBeVisible();
  await expect(page.getByLabel("Your maximum bid")).toBeVisible();
});
