import { test, expect } from "@playwright/test";

test("existing creator can reach bookings from landing", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Sign In", exact: true }).click();
  await page.getByLabel("Email", { exact: true }).fill("aanya@example.com");
  await page.getByRole("button", { name: "Continue with Email" }).click();
  await page
    .getByLabel("Enter your password", { exact: true })
    .fill("Creator@123");
  await page.getByRole("button", { name: "Log In", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Bookings", exact: true }),
  ).toBeVisible();
});
test("direct password route returns to entry and fixtures leave storage alone", async ({
  page,
}) => {
  await page.goto("/auth?step=password");
  await expect(page.getByLabel("Email", { exact: true })).toBeVisible();
  for (const id of ["3a", "3b", "C1"]) {
    await page.goto("/states/" + id);
  }
  expect(
    await page.evaluate(() => sessionStorage.length + localStorage.length),
  ).toBe(0);
});
