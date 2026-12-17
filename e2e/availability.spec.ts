import { expect, test, type Page } from "@playwright/test";
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const sunday = (page: Page) =>
  page.getByRole("checkbox", { name: "Sunday", exact: true });
const save = (page: Page) => button(page, "Save availability");
const dialog = (page: Page) => page.getByRole("dialog");
async function open(page: Page) {
  await page.goto("/states");
  await page.getByText("2h 15m before").click();
  await page.getByRole("link", { name: /Manage availability/ }).click();
  await expect(page.getByText("Weekly hours")).toBeVisible();
}
test.beforeEach(async ({ page }) => {
  await open(page);
});
test("add a touching slot, edit it and remove it, reject overlap and reversed times", async ({
  page,
}) => {
  await button(page, "Add hours for Monday").click();
  await page.getByRole("button", { name: /^Start time/ }).click();
  await expect(button(page, "5:30 PM In use")).toBeDisabled();
  await button(page, "1:00 PM").click();
  await expect(button(page, "Confirm hours")).toBeDisabled();
  await page.getByRole("button", { name: /^End time/ }).click();
  await button(page, "9:30 AM").click();
  await expect(
    page.getByRole("alert").filter({ hasText: "after start" }),
  ).toBeVisible();
  await page.getByRole("button", { name: /^End time/ }).click();
  await button(page, "3:00 PM").click();
  await button(page, "Confirm hours").click();
  await expect(save(page)).toBeEnabled();
  await button(page, "1:00 – 3:00 PM").click();
  await page.getByRole("button", { name: /^Start time/ }).click();
  await button(page, "1:30 PM").click();
  await button(page, "Confirm hours").click();
  await button(page, "1:30 – 3:00 PM").click();
  await button(page, "Remove").click();
  await expect(save(page)).toBeDisabled();
});
test("copy to four days then one and enable an unavailable day", async ({
  page,
}) => {
  await page.getByRole("button", { name: /Copy Monday/ }).click();
  await button(page, "Copy to 4 days").click();
  await page.getByRole("button", { name: /Copy Tuesday/ }).click();
  await expect(dialog(page).getByText("Same hours")).toHaveCount(4);
  await expect(dialog(page).getByLabel("Monday")).toBeDisabled();
  await button(page, "Copy to Saturday").click();
  await expect(button(page, "3:00 – 6:00 PM")).toHaveCount(6);
  await page.getByRole("button", { name: /Copy Monday/ }).click();
  await dialog(page).getByLabel("Sunday").check();
  await button(page, "Copy to Sunday").click();
  await expect(sunday(page)).toBeChecked();
  await expect(button(page, "3:00 – 6:00 PM")).toHaveCount(7);
});
test("reject occupied dates, warn for real calls, save and reload", async ({
  page,
}) => {
  await button(page, "Add unavailable days").click();
  await expect(button(page, "Thu, Oct 1")).toBeDisabled();
  await expect(button(page, "Thu, Oct 15")).toBeDisabled();
  await button(page, "Wed, Oct 14").click();
  await button(page, "Mon, Oct 19").click();
  const add = dialog(page).getByRole("button", {
    name: "Add unavailable days",
  });
  await expect(add).toBeDisabled();
  await button(page, "Tue, Oct 20").click();
  await button(page, "Thu, Oct 22").click();
  await expect(dialog(page)).toContainText("2 booked calls fall on these days");
  await expect(dialog(page)).toContainText("Ananya Rao");
  await expect(dialog(page)).toContainText("Mamaearth");
  await page.getByLabel(/Note for yourself/).fill("Goa shoot");
  await add.click();
  await save(page).click();
  await expect(button(page, "Saving…")).toBeDisabled();
  await expect(page.getByRole("status")).toContainText("Availability saved");
  await page.reload();
  await expect(page.getByText("Goa shoot")).toBeVisible();
  await expect(save(page)).toBeDisabled();
});
test("rules reset, timezone changes, offline failure and retry", async ({
  page,
  context,
}) => {
  await page.getByLabel("Break between calls").selectOption("30");
  await button(page, "Reset to recommended").click();
  await expect(save(page)).toBeDisabled();
  await page.getByLabel("Timezone").selectOption("Asia/Dubai");
  await context.setOffline(true);
  await save(page).click();
  await expect(page.getByText(/Couldn’t save/)).toBeVisible();
  await expect(save(page)).toBeEnabled();
  await context.setOffline(false);
  await save(page).click();
  await expect(page.getByRole("status")).toBeVisible();
  await page.reload();
  await expect(page.getByLabel("Timezone")).toHaveValue("Asia/Dubai");
});
for (const exit of ["link", "back", "logout"])
  for (const choice of ["Keep editing", "Discard", "Save and leave"]) {
    test(exit + " with " + choice, async ({ page }) => {
      await sunday(page).check();
      if (exit === "link")
        await page.getByRole("link", { name: "Home", exact: true }).click();
      if (exit === "back") await page.goBack();
      if (exit === "logout") {
        await page.getByRole("button", { name: /Karina Dang/ }).click();
        await button(page, "Log out").click();
      }
      await dialog(page).getByRole("button", { name: choice }).click();
      if (choice === "Keep editing") {
        await expect(sunday(page)).toBeChecked();
        await expect(save(page)).toBeEnabled();
        await sunday(page).uncheck();
        await expect(save(page)).toBeDisabled();
        await page.goBack();
        await expect(page).toHaveURL(/\/bookings$/);
      } else {
        await expect(page).toHaveURL(
          exit === "link"
            ? /\/dashboard$/
            : exit === "back"
              ? /\/bookings$/
              : /\/auth$/,
        );
        const saved = await page.evaluate(() =>
          localStorage.getItem("creators.availability.aanya@example.com"),
        );
        if (choice === "Discard") expect(saved).toBeNull();
        else expect(JSON.parse(saved!).saved.weekly[6].enabled).toBe(true);
      }
    });
  }
test("protect Forward without erasing its destination", async ({ page }) => {
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.goBack();
  await sunday(page).check();
  await page.goForward();
  await button(page, "Keep editing").click();
  await expect(sunday(page)).toBeChecked();
  await page.goForward();
  await button(page, "Discard").click();
  await expect(page).toHaveURL(/\/dashboard$/);
});
test("tab guard stays, discards, saves and stays after a failed save", async ({
  page,
  context,
}) => {
  await sunday(page).check();
  await button(page, "Pricing").click();
  await button(page, "Stay on Availability").click();
  await expect(sunday(page)).toBeChecked();
  await button(page, "Pricing").click();
  await button(page, "Discard").click();
  await expect(
    page.getByRole("heading", { name: "Pricing", exact: true }),
  ).toBeVisible();
  await button(page, "Availability").click();
  await expect(sunday(page)).not.toBeChecked();
  await sunday(page).check();
  await button(page, "Pricing").click();
  await context.setOffline(true);
  await dialog(page).getByText("Save availability").click();
  await expect(page.getByText(/Couldn’t save/)).toBeVisible();
  await expect(sunday(page)).toBeChecked();
  await context.setOffline(false);
  await button(page, "Pricing").click();
  await dialog(page).getByText("Save availability").click();
  await expect(
    page.getByRole("heading", { name: "Pricing", exact: true }),
  ).toBeVisible();
  await button(page, "Availability").click();
  await expect(save(page)).toBeDisabled();
});
test("390px layout fits the editor, popover and calendar", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  async function fits() {
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(390);
  }
  await expect(button(page, "Menu")).toBeVisible();
  await fits();
  await button(page, "Add hours for Monday").click();
  await page.getByRole("button", { name: /^Start time/ }).click();
  await fits();
  await button(page, "Cancel hours").click();
  await page.getByRole("button", { name: /Copy Monday/ }).click();
  await fits();
  await button(page, "Cancel").click();
  await button(page, "Add unavailable days").click();
  await fits();
  await expect(dialog(page)).toHaveCSS("width", "390px");
});

test("booking link copies the same URL that opens in a new tab", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await button(page, "Copy").click();
  await expect(button(page, "Copied")).toBeVisible();
  const url = await page.evaluate(() => navigator.clipboard.readText());
  expect(url).toBe("https://creator.link/aisha");
  const open = page.getByRole("link", { name: "Open", exact: true });
  await expect(open).toHaveAttribute("href", url);
  await expect(open).toHaveAttribute("target", "_blank");
});

test("390px guards fit their contents and stay centered", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await sunday(page).check();
  for (const trigger of [
    button(page, "Pricing"),
    page.getByRole("link", { name: "Bookings", exact: true }).last(),
  ]) {
    await trigger.click();
    await expect(dialog(page)).toBeVisible();
    const box = (await dialog(page).boundingBox())!;
    expect(box.height).toBeLessThan(320);
    expect(box.y + box.height / 2).toBeCloseTo(422, 0);
    expect(box.x + box.width / 2).toBeCloseTo(195, 0);
    await page.keyboard.press("Escape");
  }
});

test("Sunday copy fits a 1440 by 1024 viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1024 });
  await page.getByRole("button", { name: /Copy Sunday/ }).click();
  await expect(dialog(page)).toBeInViewport({ ratio: 1 });
  await expect(button(page, "Cancel")).toBeInViewport({ ratio: 1 });
});

test("copying an unavailable day requires explicit choices", async ({
  page,
}) => {
  await page.getByRole("checkbox", { name: "Saturday", exact: true }).uncheck();
  await page.getByRole("button", { name: /Copy Sunday/ }).click();
  await expect(dialog(page).locator("input:checked")).toHaveCount(0);
  await expect(dialog(page).getByLabel("Saturday")).toBeDisabled();
  await expect(dialog(page).getByText("Turns it off")).toHaveCount(5);
  await dialog(page).getByLabel("Monday").check();
  await button(page, "Copy to Monday").click();
  await expect(
    page.getByRole("checkbox", { name: "Monday", exact: true }),
  ).not.toBeChecked();
});

test("editing and discarding clear save errors immediately", async ({
  page,
  context,
}) => {
  await sunday(page).check();
  await context.setOffline(true);
  const error = page.getByText(/Couldn’t save/);
  for (const action of ["edit", "discard"]) {
    await save(page).click();
    await expect(error).toBeVisible();
    if (action === "edit")
      await page
        .getByRole("checkbox", { name: "Saturday", exact: true })
        .uncheck();
    else {
      await button(page, "Pricing").click();
      await button(page, "Discard").click();
    }
    await expect(error).toBeHidden({ timeout: 500 });
  }
});
