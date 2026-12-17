import { test, expect } from "@playwright/test";
test("gallery lists every preview and reflows without clipping", async ({
  page,
}) => {
  await page.goto("/states");
  const cards = page.locator('a[href^="/states/"]');
  await expect(cards).toHaveCount(45);
  await expect(cards.locator('img[loading="lazy"]')).toHaveCount(45);
  for (const [width, columns] of [
    [1440, 4],
    [1024, 2],
    [390, 1],
  ]) {
    await page.setViewportSize({ width, height: 960 });
    expect(
      await cards
        .first()
        .evaluate(
          (el) =>
            getComputedStyle(el.parentElement!).gridTemplateColumns.split(" ")
              .length,
        ),
    ).toBe(columns);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  await page.keyboard.press("Tab");
  await expect(page.getByText("Open live app")).toBeFocused();
  await expect(cards.first().locator("img")).toHaveJSProperty(
    "naturalWidth",
    576,
  );
  await page.getByRole("link", { name: /Wrong password/ }).click();
  await expect(page).toHaveURL(/states\/3b-error$/);
});
test("unknown links show a way home", async ({ page }) => {
  await page.goto("/missing-page");
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Go home" }).click();
  await expect(page.getByText("Sign In", { exact: true })).toBeVisible();
});
