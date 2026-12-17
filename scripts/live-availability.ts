import type { Page } from "@playwright/test";
export async function liveAvailability(page: Page, id: string, out: string) {
  const base = process.env.COMPARE_URL || "http://localhost:3000";
  await page.goto(base + "/states");
  if (id === "C0") {
    await page.evaluate(() =>
      sessionStorage.setItem(
        "creators.session",
        JSON.stringify({
          version: 1,
          email: "new@example.com",
          startedAt: Date.now(),
        }),
      ),
    );
    await page.goto(base + "/bookings");
    await page.getByText("Set up bookings").waitFor();
  } else {
    await page.getByRole("link", { name: "2h 15m before" }).click();
    await page.getByRole("link", { name: /Manage availability/ }).click();
    await page.getByRole("heading", { name: "Weekly hours" }).waitFor();
    if (id === "C25") {
      await page.getByRole("button", { name: "Add hours for Monday" }).click();
      await page.getByRole("button", { name: "Start time" }).click();
    }
    if (id === "C26") {
      await page.getByRole("button", { name: /Copy Monday/ }).click();
    }
    if (id === "C26b") {
      await page.getByRole("button", { name: /Copy Monday/ }).click();
      await page.getByText("Copy to 4 days").click();
      await page.getByRole("button", { name: /Copy Tuesday/ }).click();
      await page.getByText("Copy to Saturday").waitFor();
    }
    if (id === "C27") {
      await page.getByText("Add unavailable days", { exact: true }).click();
      await page.getByRole("button", { name: "Tue, Oct 20" }).click();
      await page.getByRole("button", { name: "Thu, Oct 22" }).click();
      await page
        .getByLabel("Note for yourself", { exact: false })
        .fill("Goa shoot");
      await page.getByText(/2 booked calls/).waitFor();
    }
    if (id === "C40" || id === "C40b") {
      await page
        .getByRole("group", { name: "Wednesday" })
        .getByRole("button", { name: /10:00/ })
        .click();
      await page.getByRole("button", { name: "End time" }).click();
      await page.getByRole("button", { name: "2:00 PM", exact: true }).click();
      await page.getByRole("button", { name: "Confirm hours" }).click();
      await page
        .getByRole("group", { name: "Thursday" })
        .getByRole("button", { name: /2:00/ })
        .click();
      await page.getByRole("button", { name: "Remove", exact: true }).click();
      await page.getByRole("button", { name: "Save availability" }).click();
      await page.getByText("Saving…").waitFor({ timeout: 2000 });
    }
    if (id === "C40b") {
      await page.getByRole("status").waitFor();
    }
    if (id === "C41") {
      await page.getByRole("checkbox", { name: "Sunday" }).click();
      await page.getByRole("link", { name: "Home", exact: true }).click();
      await page.getByRole("dialog").waitFor();
    }
    if (id === "C42") {
      await page.getByRole("checkbox", { name: "Sunday" }).click();
      await page.getByRole("button", { name: "Pricing" }).click();
      await page.getByRole("dialog").waitFor();
    }
  }
  await page.mouse.move(0, 0);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, (img) => img.decode()));
  });
  await page.screenshot({ path: out + "/live.png", animations: "disabled" });
  console.log("Live checked", page.url());
}
