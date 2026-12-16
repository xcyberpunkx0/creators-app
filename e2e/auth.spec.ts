import { expect, test, type Page } from "@playwright/test";

const demoEmail = "aanya@example.com";

async function submitEmail(page: Page, email = demoEmail) {
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByRole("button", { name: "Continue with Email" }).click();
}

async function savedData(page: Page) {
  return page.evaluate(() =>
    JSON.stringify([
      Object.entries(localStorage),
      Object.entries(sessionStorage),
    ]),
  );
}

let browserErrors: string[];

test.beforeEach(async ({ page }) => {
  browserErrors = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
});

test.afterEach(() => {
  expect(browserErrors).toEqual([]);
});

test("wrong password shows feedback and a correct password signs in", async ({
  page,
}) => {
  await page.goto("/auth");
  await submitEmail(page);

  const password = page.getByLabel("Enter your password", { exact: true });
  const login = page.getByRole("button", { name: "Log In", exact: true });
  await password.fill("Wrong@123");
  await login.click();
  const feedback = page
    .getByRole("alert")
    .filter({ hasText: "Incorrect password." });
  await expect(feedback).toHaveText(
    "Incorrect password. Try again or reset it.",
  );
  await expect(password).toHaveAttribute("aria-invalid", "true");
  await expect(password).toHaveValue("Wrong@123");
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  expect(await savedData(page)).not.toContain("Wrong@123");
  await expect(login).toBeEnabled();

  await password.fill("Creator@123");
  await expect(feedback).toHaveCount(0);
  await login.click();
  await expect(
    page.getByRole("heading", { name: "Bookings", exact: true }),
  ).toBeVisible();
  expect(await savedData(page)).not.toContain("Creator@123");

  await page.goto("/auth");
  await expect(page).toHaveURL(/\/bookings$/);
});

test("new email creates a demo account and resumes the temporary profile on refresh", async ({
  page,
}) => {
  const email = "first.creator@example.com";
  await page.goto("/auth");
  await submitEmail(page, email);
  await expect(page).toHaveURL(/\/auth\?step=create-password$/);

  await page.goBack();
  await expect(page.getByLabel("Email", { exact: true })).toHaveValue(email);
  await page.goForward();
  const password = page.getByLabel("Create a password", { exact: true });
  await expect(password).toBeVisible();
  const create = page.getByRole("button", { name: "Create Account" });

  await password.fill("weak123");
  await expect(
    page
      .getByRole("alert")
      .filter({ hasText: "Password must be 8+ characters" }),
  ).toBeVisible();
  await expect(create).toBeDisabled();
  await password.fill("NewCreator@1");
  await create.click();
  await expect(page).toHaveURL(/\/auth\?step=profile$/);
  await expect(
    page.getByRole("heading", { name: "Complete your profile" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Complete your profile" }),
  ).toBeVisible();
  const storage = await savedData(page);
  expect(storage).toContain(email);
  expect(storage).not.toContain("NewCreator@1");
  expect(storage).not.toContain("weak123");
});

test("wrong OTP shows six invalid fields and a correct pasted OTP continues", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/auth");
  await page.getByRole("button", { name: "Use Mobile Number" }).click();
  const phone = page.getByLabel("Mobile number", { exact: true });
  await phone.fill("+919876543210");
  await expect(phone).toHaveValue("+91 98765 43210");
  await page.getByRole("button", { name: "Send Code" }).click();
  await expect(page).toHaveURL(/\/auth\?step=otp$/);
  const first = page.getByRole("textbox", { name: "Digit 1 of 6" });
  const second = page.getByRole("textbox", { name: "Digit 2 of 6" });
  const verify = page.getByRole("button", { name: "Verify", exact: true });
  await expect(verify).toBeDisabled();

  await first.fill("0");
  await expect(second).toBeFocused();
  await second.press("Backspace");
  await expect(first).toBeFocused();
  await expect(first).toHaveValue("");
  await first.fill("000000");
  await verify.click();
  await expect(
    page.getByRole("alert").filter({ hasText: "That code didn't match." }),
  ).toHaveText("That code didn't match. Try again.");
  await expect(
    page
      .getByRole("group", { name: "Verification code" })
      .locator('[aria-invalid="true"]'),
  ).toHaveCount(6);

  await page.clock.fastForward(30_000);
  await page.getByRole("button", { name: "Resend", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Code sent.");
  await expect(verify).toBeDisabled();
  await first.evaluate((input) => {
    const clipboardData = new DataTransfer();
    clipboardData.setData("text", "482916");
    input.dispatchEvent(
      new ClipboardEvent("paste", {
        clipboardData,
        bubbles: true,
        cancelable: true,
      }),
    );
  });
  await verify.click();
  await expect(
    page.getByRole("heading", { name: "Complete your profile" }),
  ).toBeVisible();
  expect(await savedData(page)).not.toContain("482916");
});

test("password recovery confirms the request, resends, and returns to log in", async ({
  page,
}) => {
  await page.goto("/auth");
  await submitEmail(page);
  await page.getByRole("button", { name: "Forgot password?" }).click();
  await expect(
    page.getByRole("heading", { name: "Reset your password" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Send Reset Link" }).click();
  await expect(
    page.getByRole("heading", { name: "Check your inbox" }),
  ).toBeVisible();

  await page.goBack();
  await expect(
    page.getByRole("heading", { name: "Reset your password" }),
  ).toBeVisible();
  await page.goForward();
  await expect(
    page.getByRole("heading", { name: "Check your inbox" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Resend link" }).click();
  await expect(page.getByRole("status")).toHaveText("Reset link sent again.");
  await page.getByRole("button", { name: "Back to Log In" }).click();
  await expect(
    page.getByLabel("Enter your password", { exact: true }),
  ).toHaveValue("");
  await expect(page.getByText(demoEmail, { exact: true })).toBeVisible();
  expect(await savedData(page)).toBe("[[],[]]");
});

for (const provider of ["Google", "Apple"]) {
  test(`${provider} demo sign-in goes directly to bookings`, async ({
    page,
  }) => {
    await page.goto("/auth");
    await page
      .getByRole("button", { name: "Sign in with " + provider })
      .click();
    await expect(page).toHaveURL(/\/bookings$/);
    await expect(
      page.getByRole("heading", { name: "Bookings", exact: true }),
    ).toBeVisible();
  });
}

test("email entry stays fixed during typing and validation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("/auth");
  const input = page.getByLabel("Email", { exact: true });
  const card = page.locator("section").filter({ has: input });
  await expect(input).toBeVisible();
  const top = () =>
    card.evaluate((element) => element.getBoundingClientRect().top);
  expect(await top()).toBe(176);
  await input.fill("invalid");
  expect(await top()).toBe(176);
  await page.getByRole("button", { name: "Continue with Email" }).click();
  await expect(input).toHaveAttribute("aria-invalid", "true");
  expect(await top()).toBe(176);
  await input.fill(demoEmail);
  expect(await top()).toBe(176);
});
