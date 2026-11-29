import { expect, test } from "@playwright/test";

test("renders the auction catalog and supports keyboard navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Auction House/);
  await expect(page.getByRole("main")).toContainText("Good equipment");
  await expect(page.getByText("4 lots found")).toBeVisible();
  await expect(page.getByRole("link", { name: "Skip to main content" })).toHaveAttribute("href", "#main-content");
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Lenovo ThinkStation P620" })).toBeVisible();
  await expect(page.getByRole("link", { name: "How it works" })).toHaveAttribute("href", "/how-it-works");
  await expect(page.getByRole("link", { name: "Sell equipment" })).toHaveAttribute("href", "/sell");
  await expect(page.getByPlaceholder("Search title, model, category, or location")).toBeEnabled();
  await expect(page.getByRole("button", { name: "Sign in" })).toBeDisabled();
  await expect(page.getByLabel("Search auctions")).toBeEnabled();

  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole("button", { name: "Open navigation menu" });
  await menu.click();
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();

  await menu.click();
  await page.getByRole("link", { name: "How it works" }).click();
  await expect(page).toHaveURL(/how-it-works/);
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeFocused();
});

test("navigates every catalog card to its detail route", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Lenovo ThinkStation P620" }).click();
  await expect(page).toHaveURL(/auctions\/thinkstation-p620/);
  await expect(page.getByRole("heading", { name: "Lenovo ThinkStation P620" })).toBeVisible();
  await expect(page.getByLabel("Your maximum bid")).toBeVisible();
  await expect(page.getByLabel("Your maximum bid")).toBeDisabled();
  await expect(page.getByRole("button", { name: "Sign in to bid" })).toBeDisabled();
  await expect(page.getByText("Next minimum bid $1,265")).toBeVisible();

  await page.goto("/");
  await expect(page.getByRole("link", { name: /Dell Precision 5680 Mobile/ })).toHaveCount(1);
  await expect(page.getByRole("link", { name: /Dell PowerEdge R740/ })).toHaveCount(1);
});

test("supports search, filters, and resetting no results", async ({ page }) => {
  await page.goto("/");
  const search = page.getByLabel("Search auctions");
  await search.fill("does-not-exist");
  await expect(page.getByRole("status")).toContainText("No matching auctions");
  await page.getByRole("button", { name: "Reset search and filters" }).click();
  await expect(page.getByText("4 lots found")).toBeVisible();
  await search.fill("P620");
  await expect(page.getByRole("link", { name: /Lenovo ThinkStation P620/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Dell Precision 5680 Mobile/ })).toHaveCount(0);
  await page.getByRole("button", { name: "Reset filters" }).click();
  await page.getByLabel("Category").selectOption({ label: "Server" });
  await expect(page.getByRole("link", { name: /Dell PowerEdge R740/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Lenovo ThinkStation P620/ })).toHaveCount(0);
});

test("renders honest placeholder destinations", async ({ page }) => {
  await page.goto("/how-it-works");
  await expect(page.getByRole("heading", { name: "A clearer way to buy useful equipment." })).toBeVisible();
  await expect(page.getByText("This area is intentionally limited to a preview until a later milestone.")).toBeVisible();

  await page.goto("/sell");
  await expect(page.getByRole("heading", { name: "Give good equipment another run." })).toBeVisible();
});

test("renders a closed auction without bidding controls", async ({ page }) => {
  await page.goto("/auctions/poweredge-r740");
  await expect(page.getByText("Auction closed")).toBeVisible();
  await expect(page.getByText("Final bid")).toBeVisible();
  await expect(page.getByText("no longer accepting bids")).toBeVisible();
  await expect(page.getByLabel("Your maximum bid")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Sign in to bid" })).toHaveCount(0);
});
