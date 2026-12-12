import { expect, test } from "@playwright/test";

test("renders the seeded catalog with accessible landmarks", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Auction House/);
  await expect(page.getByRole("main")).toContainText("Good equipment");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByText("4 lots found")).toBeVisible();
  await expect(page.getByRole("link", { name: "Skip to main content" })).toHaveAttribute("href", "#main-content");
  await expect(page.locator("#primary-navigation")).toBeAttached();
  await expect(page.getByRole("link", { name: "Lenovo ThinkStation P620" })).toBeVisible();
  await expect(page.getByLabel("Search auctions")).toBeEnabled();
  await expect(page.getByLabel("Category")).toBeEnabled();
  await expect(page.getByLabel("Condition")).toBeEnabled();
  await expect(page.getByLabel("Closing")).toBeEnabled();
  await expect(page.getByLabel("Price")).toBeEnabled();
  await expect(page.getByLabel("Fulfillment")).toBeEnabled();
  await expect(page.locator("button.sign-in")).toBeDisabled();
});

test("supports responsive navigation and restores focus after closing", async ({ page }) => {
  await page.goto("/");
  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole("button", { name: "Open navigation menu" });
  await expect(menu).toBeVisible();
  await menu.click();
  const closeMenu = page.getByRole("button", { name: "Close navigation menu" });
  await expect(closeMenu).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: "How it works" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();

  await menu.click();
  await page.getByRole("link", { name: "How it works" }).click();
  await expect(page).toHaveURL(/how-it-works/);
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeFocused();
});

test("navigates from an active catalog card to a read-only detail journey", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Lenovo ThinkStation P620" }).click();
  await expect(page).toHaveURL(/auctions\/thinkstation-p620/);
  await expect(page.getByRole("heading", { name: "Lenovo ThinkStation P620" })).toBeVisible();
  await expect(page.getByText("Active auction")).toBeVisible();
  await expect(page.getByText("Real bidding isn’t available yet.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Bidding coming in Milestone 2" })).toBeDisabled();
  await expect(page.getByText("Next minimum bid $1,265")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Specifications" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bid history" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Getting the lot" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Back to auctions/ })).toHaveAttribute("href", "/");

  const gallery = page.getByRole("group", { name: /image gallery/ });
  await expect(gallery).toBeVisible();
  const secondImage = gallery.getByRole("button", { name: /Show image 2/ });
  await secondImage.focus();
  await page.keyboard.press("Enter");
  await expect(secondImage).toHaveAttribute("aria-pressed", "true");
});

test("recovers from no search results and applies a catalog filter", async ({ page }) => {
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

test("renders the closed auction state without an actionable bid control", async ({ page }) => {
  await page.goto("/auctions/poweredge-r740");
  await expect(page.getByRole("heading", { name: "Dell PowerEdge R740" })).toBeVisible();
  await expect(page.getByText("Auction closed")).toBeVisible();
  await expect(page.getByText("Final bid")).toBeVisible();
  await expect(page.getByText("no longer accepting bids")).toBeVisible();
  await expect(page.getByRole("button", { name: /Bidding coming/ })).toHaveCount(0);
  await expect(page.getByText("Real bidding isn’t available yet.")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Bid history" })).toBeVisible();
});

test("renders recoverable placeholder routes", async ({ page }) => {
  await page.goto("/how-it-works");
  await expect(page.getByRole("heading", { name: "A clearer way to buy useful equipment." })).toBeVisible();
  await expect(page.getByText("This area is intentionally limited to a preview until a later milestone.")).toBeVisible();

  await page.goto("/sell");
  await expect(page.getByRole("heading", { name: "Give good equipment another run." })).toBeVisible();

  await page.goto("/auctions/not-a-real-lot");
  await expect(page.getByRole("heading", { name: "That lot may have moved on." })).toBeVisible();
  await page.getByRole("link", { name: /Back to auctions/ }).click();
  await expect(page).toHaveURL(/\/$/);
});
