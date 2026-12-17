import { test, expect, type Page } from "@playwright/test";
async function open(page: Page, time = "2h 15m before") {
  await page.goto("/states");
  await page.getByRole("link", { name: time }).click();
  await expect(
    page.getByRole("heading", { name: "Bookings", exact: true }),
  ).toBeVisible();
}
const request = (page: Page, name: string) =>
  page.getByRole("article").filter({ hasText: name });
async function decline(page: Page, name: string) {
  await request(page, name).getByRole("button", { name: "Decline" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("textbox")).toBeFocused();
  await dialog.getByRole("button", { name: "Decline request" }).click();
}
test("accept once, order by date, block the competing slot and persist", async ({
  page,
}) => {
  await open(page);
  await request(page, "Priya")
    .getByRole("button", { name: "Accept" })
    .dblclick();
  await expect(
    request(page, "Ananya").getByRole("button", { name: "Accept" }),
  ).toBeDisabled();
  await page.reload();
  await expect(page.getByText("UPCOMING 4", { exact: true })).toBeVisible();
  await expect(
    page.locator("main section h3").filter({ hasNotText: "₹" }),
  ).toHaveText([
    "Rohan Mehta",
    "Ananya Rao",
    "Kabir Singh",
    "Ananya Rao",
    "Priya Sharma",
    "Meera Iyer",
  ]);
  await page
    .getByRole("button", { name: "Details", exact: true })
    .first()
    .click();
  await expect(page.getByRole("dialog")).toContainText("Ananya Rao");
  await expect(page.getByRole("dialog").getByText("Accept")).toHaveCount(0);
});
test("decline and undo preserves position and pauses for hover and focus", async ({
  page,
}) => {
  await page.clock.install();
  await open(page);
  await decline(page, "Priya");
  const undo = page.getByRole("button", { name: "Undo" });
  await undo.hover();
  await page.clock.fastForward(9000);
  await undo.focus();
  await page.mouse.move(5, 5);
  await page.clock.fastForward(9000);
  await undo.press("Enter");
  await expect(page.locator("main section h3").first()).toHaveText(
    "Priya Sharma",
  );
  await decline(page, "Priya");
  await page.clock.fastForward(8100);
  await expect(undo).toHaveCount(0);
});
test("second decline makes the first final", async ({ page }) => {
  await open(page);
  await decline(page, "Priya");
  await decline(page, "Rohan");
  await expect(page.getByRole("status")).toContainText(
    "Rohan is refunded ₹800",
  );
  await page.getByText("Undo").click();
  await page.reload();
  await expect(request(page, "Rohan")).toBeVisible();
  await expect(request(page, "Priya")).toHaveCount(0);
});
test("cancel confirmation, reset and logout", async ({ page }) => {
  await open(page);
  const more = page.getByRole("button", { name: "More for Kabir Singh" });
  const cancel = page.getByRole("button", {
    name: "Cancel all upcoming calls",
  });
  await more.click();
  await cancel.click();
  await page.getByText("Keep calls").click();
  await more.click();
  await cancel.click();
  await cancel.click();
  await expect(page.getByText("UPCOMING 0")).toBeVisible();
  await expect(page.getByText("Next call", { exact: true })).toHaveCount(0);
  const account = page.getByRole("button", { name: /Karina Dang/ });
  await account.click();
  await page.getByText("Reset demo data").click();
  await expect(page.getByText("UPCOMING 3")).toBeVisible();
  await page.reload();
  await expect(more).toBeVisible();
  await account.click();
  await page.getByText("Log out").click();
  await expect(page).toHaveURL(/\/auth$/);
});
test("panel restores focus on Escape, Close and overlay", async ({ page }) => {
  await open(page);
  const trigger = page.getByRole("button", { name: "View details" }).first();
  for (const method of ["escape", "close", "overlay"]) {
    await trigger.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    if (method === "escape") await page.keyboard.press("Escape");
    else if (method === "close")
      await page.getByRole("button", { name: "Close" }).press("Enter");
    else await page.mouse.click(100, 100);
    await expect(trigger).toBeFocused();
  }
});
test("390px panel and decline dialog fit and support keyboard input", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page);
  await page.getByText("View details").first().click();
  const dialog = page.getByRole("dialog");
  for (const panel of [true, false]) {
    await expect(dialog).toHaveCSS("width", "390px");
    await expect(dialog).toHaveCSS("height", "844px");
    expect(await dialog.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(
      390,
    );
    if (panel) await dialog.getByRole("button", { name: "Decline" }).click();
  }
  await expect(dialog.getByRole("checkbox")).toBeChecked();
  await dialog.getByText("Other", { exact: true }).press("Enter");
  await expect(dialog.getByText("Other", { exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await dialog.getByRole("textbox").fill("a".repeat(305));
  await expect(dialog.getByText("300 / 300")).toBeVisible();
});
test("clock drives dashboard reminder, snooze, live notification and history", async ({
  page,
}) => {
  await page.clock.install();
  await open(page);
  await expect(page.getByText("Opens at 3:50 PM")).toBeDisabled();
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  const notice = page.getByLabel("Call notification");
  await expect(notice).toHaveCount(0);
  await page.clock.fastForward(125 * 60000);
  await expect(notice).toContainText("STARTS IN 10 MIN");
  await notice.getByText("Remind me in 5 min").click();
  await page.clock.fastForward(299000);
  await expect(notice).toHaveCount(0);
  await page.clock.fastForward(1500);
  await notice.getByRole("button", { name: "Dismiss" }).click();
  await page.reload();
  await expect(page.getByText("Good afternoon, Aanya")).toBeVisible();
  await expect(notice).toHaveCount(0);
  await page.clock.fastForward(7 * 60000);
  await expect(notice).toContainText("LIVE NOW");
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await expect(
    page.getByText("Started 2 min ago", { exact: false }),
  ).toBeVisible();
  await notice.getByText("Join now").click();
  await expect(page.getByText("Demo only")).toBeVisible();
  await page.clock.fastForward(28 * 60000);
  await expect(notice).toHaveCount(0);
  await page.getByText("Back to Bookings").click();
  await expect(page.getByText("UPCOMING 2")).toBeVisible();
  await page.getByText("Past calls", { exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Kabir Singh" }),
  ).toBeVisible();
});
test("demo links and reminders follow dashboard navigation", async ({
  page,
}) => {
  await open(page, "8 min before");
  await expect(page.getByText("Join call", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Analytics", exact: true }).click();
  await page.getByText("Open lobby").click();
  await expect(page.getByText("Demo only")).toBeVisible();
  await open(page, "2 min after");
  await page.getByText("Dismiss", { exact: true }).click();
  await page.reload();
  await expect(page.getByText("Live now", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Call notification")).toHaveCount(0);
});

test("booking previews never read or replace the live store", async ({
  page,
}) => {
  await open(page);
  await decline(page, "Priya");
  const snapshot = () =>
    page.evaluate(() => [
      JSON.stringify(localStorage),
      JSON.stringify(sessionStorage),
    ]);
  const saved = await snapshot();
  for (const id of ["C23", "C36", "C32", "C49", "C48", "C50", "C51", "C51b"]) {
    await page.goto("/states/" + id);
    await expect(page.locator("main")).toBeVisible();
    expect(await snapshot()).toEqual(saved);
  }
  await page.goto("/bookings");
  await expect(page.getByText("UPCOMING 3")).toBeVisible();
  await expect(request(page, "Priya")).toHaveCount(0);
});
