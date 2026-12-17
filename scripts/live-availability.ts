import type { Page } from "@playwright/test";
export async function liveAvailability(page: Page, id: string, out: string) {
  const base = process.env.COMPARE_URL || "http://localhost:3000";
  await page.goto(base + "/states");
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
  await page.mouse.move(0, 0);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, (img) => img.decode()));
  });
  await page.screenshot({ path: out + "/live.png", animations: "disabled" });
  console.log("Live checked", page.url());
}
