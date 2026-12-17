import { expect, test, type Page } from "@playwright/test";
const photo = "public/assets/images/profile-crop-photo.png";
async function signup(page: Page, phone = false, returning = false) {
  await page.goto("/auth");
  if (phone) {
    await page.getByRole("button", { name: "Use Mobile Number" }).click();
    await page.getByLabel("Mobile number", { exact: true }).fill("9876543210");
    await page.getByRole("button", { name: "Send Code" }).click();
    await page.getByLabel("Digit 1 of 6").fill("482916");
    await page.getByRole("button", { name: "Verify" }).click();
  } else {
    await page
      .getByLabel("Email", { exact: true })
      .fill("new.creator@example.com");
    await page.getByRole("button", { name: "Continue with Email" }).click();
    await page.locator("#password").fill("Example@123");
    await page
      .getByRole("button", { name: returning ? "Log In" : "Create Account" })
      .click();
  }
}
async function fill(page: Page) {
  await page.getByLabel("First Name").fill("Maya");
  await page.getByLabel("Last Name").fill("Chen");
  await page.getByLabel("Username").fill("mayac");
}
async function crop(page: Page) {
  await page.getByLabel("Profile photo").setInputFiles(photo);
  await expect(page.getByRole("button", { name: "Save Photo" })).toBeEnabled();
  await page.getByLabel("Zoom").fill("1.25");
}
for (const phone of [false, true])
  test(
    "complete " +
      (phone ? "phone" : "email") +
      " signup and return to bookings",
    async ({ page }) => {
      await signup(page, phone);
      await fill(page);
      await crop(page);
      await page.getByRole("button", { name: "Save Photo" }).click();
      const avatar = page
        .getByRole("button", { name: "Replace Photo" })
        .locator("img");
      await expect(avatar).toHaveAttribute("src", /^data:image\/jpeg/);
      await expect
        .poll(() =>
          avatar.evaluate((node: HTMLImageElement) => [
            node.naturalWidth,
            node.naturalHeight,
          ]),
        )
        .toEqual([256, 256]);
      await page.getByRole("button", { name: "Continue" }).click();
      expect(
        await page.evaluate(
          () =>
            JSON.parse(
              sessionStorage.getItem("creators.pendingProfile") ?? "{}",
            ).draft,
        ),
      ).toBeUndefined();
      await page.getByRole("button", { name: "Orange" }).click();
      await page.getByRole("button", { name: "Urbanist" }).click();
      await page.reload();
      for (const name of ["Orange", "Urbanist"])
        await expect(page.getByRole("button", { name })).toHaveAttribute(
          "aria-pressed",
          "true",
        );
      await expect(page.getByText("Send Enquiry")).toHaveCSS(
        "background-color",
        "rgb(255, 77, 0)",
      );
      await page
        .getByRole("button", {
          name: phone ? "Skip to Dashboard" : "Complete Building the Website",
        })
        .click();
      await expect(page).toHaveURL(/\/bookings$/);
      await expect(page.getByText("Set up bookings")).toBeVisible();
      if (!phone) {
        await page.getByText("Set hours & prices").click();
        await expect(
          page.getByRole("heading", { name: "Availability", exact: true }),
        ).toBeVisible();
        await expect(page.getByRole("button", { name: "Pricing" })).toHaveCount(
          0,
        );
        await page.getByRole("checkbox", { name: "Sunday" }).check();
        await page.getByText("Save availability").click();
        await expect(page.getByRole("status")).toContainText(
          "Availability saved",
        );
        await page
          .getByRole("main")
          .getByRole("link", { name: "Bookings" })
          .click();
        await expect(page.getByText("UPCOMING 3")).toBeVisible();
        await page.reload();
        await expect(page.getByText("UPCOMING 3")).toBeVisible();
      }
      await page.getByRole("link", { name: /creators.app\/aanya/ }).click();
      await expect(
        page.getByRole("button", { name: "Urbanist" }),
      ).toHaveAttribute("aria-pressed", "true");
      await page.evaluate(() => sessionStorage.clear());
      await signup(page, phone, true);
      await expect(page).toHaveURL(/\/bookings$/);
    },
  );
test("taken username, missing photo and oversized file", async ({ page }) => {
  await signup(page);
  await fill(page);
  await page.getByLabel("Username").fill("maya");
  await page.getByRole("button", { name: "maya.chen" }).click();
  await expect(page.getByLabel("Username")).toHaveValue("maya.chen");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("A profile photo is required")).toBeVisible();
  await page.getByLabel("Profile photo").setInputFiles({
    name: "large.jpg",
    mimeType: "image/jpeg",
    buffer: Buffer.alloc(5 * 1024 * 1024),
  });
  await expect(page.getByText(/This file is too large/)).toBeVisible();
});
test("390px profile, crop, offline retry and replacement cancel", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await signup(page);
  await fill(page);
  async function fits() {
    expect(
      await page
        .locator("section")
        .filter({
          has: page.getByRole("button", { name: /Continue|Save Photo/ }),
        })
        .evaluate(
          (el) =>
            el.getBoundingClientRect().right <= 390 &&
            el.scrollWidth <= el.clientWidth,
        ),
    ).toBe(true);
  }
  await fits();
  await crop(page);
  await fits();
  await context.setOffline(true);
  await page.getByRole("button", { name: "Save Photo" }).click();
  await expect(
    page.getByRole("heading", { name: "Upload failed" }),
  ).toBeVisible();
  await context.setOffline(false);
  await page.getByRole("button", { name: "Try Again" }).click();
  const replace = page.getByRole("button", { name: "Replace Photo" });
  const before = await replace.locator("img").getAttribute("src");
  await crop(page);
  await page.getByRole("button", { name: "Cancel" }).click();
  expect(await replace.locator("img").getAttribute("src")).toBe(before);
});

test("all website styles apply inside the preview and fixtures leave storage alone", async ({
  page,
}) => {
  await page.goto("/states/3g");
  const heading = page.getByRole("heading", { name: "Here's your website" });
  const family = () =>
    heading.evaluate((el) => getComputedStyle(el).fontFamily);
  const outer = await family();
  const preview = page.getByText("Send Enquiry");
  const rendered = new Set<string>();
  for (const font of ["Figtree", "DM Sans", "Urbanist", "Geist"]) {
    await page.getByRole("button", { name: font }).click();
    await expect(page.getByRole("button", { name: font })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    rendered.add(
      await preview.evaluate((el) => getComputedStyle(el).fontFamily),
    );
    expect(await family()).toBe(outer);
  }
  expect(rendered.size).toBe(4);
  for (const [name, rgb] of Object.entries({
    Charcoal: "0, 1, 0",
    Red: "233, 40, 31",
    Orange: "255, 77, 0",
    Purple: "89, 46, 255",
  })) {
    await page.getByRole("button", { name }).click();
    await expect(preview).toHaveCSS("background-color", "rgb(" + rgb + ")");
    await expect(
      page.getByRole("button", { name: "Complete Building the Website" }),
    ).toHaveCSS("background-color", "rgb(89, 46, 255)");
  }
  expect(
    await page.evaluate(() => sessionStorage.length + localStorage.length),
  ).toBe(0);
});

test("profile draft restores normalized username and names", async ({
  page,
}) => {
  await signup(page);
  await fill(page);
  const input = page.getByLabel("Username");
  await input.fill("M!");
  await expect(page.locator("form").getByRole("alert")).toContainText("3–30");
  await input.fill("Maya.C_1");
  await page.reload();
  await expect(input).toHaveValue("maya.c_1");
  await expect(page.getByLabel("First Name")).toHaveValue("Maya");
  await expect(page.getByLabel("Last Name")).toHaveValue("Chen");
});
