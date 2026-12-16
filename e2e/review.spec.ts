import { test, expect } from "@playwright/test";

for (const width of [360, 390]) {
  test(`auth fits a ${width}px viewport`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/auth");
    const input = page.getByLabel("Email", { exact: true });
    await expect(input).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const bounds = await page
      .locator("section")
      .filter({ has: input })
      .boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page.screenshot({
      path: testInfo.outputPath("auth-" + width + ".png"),
    });
    await input.click();
    await expect(input).toHaveCSS("outline-style", "none");
    await expect(input).toHaveCSS("border-top-color", "rgb(24, 23, 29)");
  });
}
test("unknown frame and site icon return appropriate responses", async ({
  request,
}) => {
  expect((await request.get("/states/unknown")).status()).toBe(404);
  expect((await request.get("/favicon.ico")).status()).toBe(200);
});
test("sidebar opens the selected destination and offers a return link", async ({
  page,
}) => {
  await page.goto("/states/C1");
  await page.getByRole("link", { name: "Analytics", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Analytics" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Analytics", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    page.getByRole("link", { name: "Back to Bookings" }),
  ).toHaveAttribute("href", "/bookings");
});

test("mobile stat cards contain the full trend line", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 844 });
  await page.goto("/states/C1");
  await page.evaluate(() => document.fonts.ready);
  const cards = page.getByRole("article").filter({ hasText: "from last week" });
  await expect(cards).toHaveCount(4);
  const footersFit = await cards.evaluateAll((articles) =>
    articles.every((article) => {
      const trend = article.querySelector("p");
      return (
        trend &&
        trend.getBoundingClientRect().bottom <=
          article.getBoundingClientRect().bottom
      );
    }),
  );
  expect(footersFit).toBe(true);
});
