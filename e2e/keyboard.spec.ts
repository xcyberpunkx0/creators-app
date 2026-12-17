import { test, expect, type Locator, type Page } from "@playwright/test";
test.use({ reducedMotion: "reduce", viewport: { width: 1440, height: 1024 } });
async function tabTo(page: Page, target: Locator) {
  await expect(target).toBeVisible();
  await expect(target).toBeEnabled();
  for (let i = 0; i < 80; i++) {
    if (await target.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press("Tab");
  }
  throw Error("Cannot tab to " + target);
}
test("keyboard sign in, respond, edit and save hours", async ({ page }) => {
  const press = (key = "Enter") => page.keyboard.press(key);
  await page.goto("/");
  await tabTo(page, page.getByText("Sign In", { exact: true }));
  await press();
  await tabTo(page, page.getByLabel("Email", { exact: true }));
  await page.keyboard.type("aanya@example.com");
  await press();
  await tabTo(page, page.locator("#password"));
  await page.keyboard.type("Creator@123");
  await press();
  const details = page.getByText("View details").first();
  await tabTo(page, details);
  await press();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(
    await dialog.evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0);
  await press("Escape");
  await expect(details).toBeFocused();
  await tabTo(
    page,
    page.getByRole("button", { name: "Decline", exact: true }).first(),
  );
  await press();
  await expect(dialog.getByRole("textbox")).toBeFocused();
  await tabTo(page, dialog.getByText("Decline request"));
  await press();
  await tabTo(page, page.getByText("Undo", { exact: true }));
  await press();
  await tabTo(page, page.getByRole("link", { name: /Manage availability/ }));
  await press();
  const sunday = page.getByRole("checkbox", { name: "Sunday" });
  await tabTo(page, sunday);
  await press("Space");
  const pricing = page.getByRole("button", { name: "Pricing", exact: true });
  await tabTo(page, pricing);
  await press();
  await expect(dialog).toBeVisible();
  await press("Escape");
  await expect(pricing).toBeFocused();
  await tabTo(page, page.getByText("Save availability", { exact: true }));
  await press();
  await expect(page.getByRole("status")).toContainText("Availability saved");
});
test("keyboard signup through crop, website and first booking setup", async ({
  page,
}) => {
  const enter = () => page.keyboard.press("Enter");
  await page.goto("/auth");
  await tabTo(page, page.getByLabel("Email", { exact: true }));
  await page.keyboard.type("keyboard@example.com");
  await enter();
  await tabTo(page, page.locator("#password"));
  await page.keyboard.type("Example@123");
  await enter();
  const chooser = page.waitForEvent("filechooser");
  await tabTo(page, page.getByRole("button", { name: "Add photo" }));
  await enter();
  await (await chooser).setFiles("public/assets/images/profile-crop-photo.png");
  await tabTo(page, page.getByLabel("Zoom"));
  await page.keyboard.press("ArrowRight");
  await tabTo(page, page.getByText("Save Photo"));
  await enter();
  for (const [field, text] of [
    ["First Name", "Maya"],
    ["Last Name", "Chen"],
    ["Username", "mayac"],
  ]) {
    await tabTo(page, page.getByLabel(field));
    await page.keyboard.type(text);
  }
  await tabTo(
    page,
    page.getByRole("button", { name: "Continue", exact: true }),
  );
  await enter();
  await tabTo(page, page.getByText("Complete Building the Website"));
  await enter();
  await tabTo(page, page.getByText("Set up bookings"));
  await enter();
  await tabTo(page, page.getByRole("checkbox", { name: "Sunday" }));
  await page.keyboard.press("Space");
  await tabTo(page, page.getByText("Save availability", { exact: true }));
  await enter();
  await expect(page.getByRole("status")).toContainText("Availability saved");
});
