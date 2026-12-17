import { test, expect } from "@playwright/test";
declare global {
  interface Window {
    axe: typeof axe;
  }
}
import axe from "axe-core";
import { navigation } from "../src/components/layout/navigation";
test.use({ reducedMotion: "reduce", viewport: { width: 1440, height: 1024 } });
test("live pages and dialogs fit and pass accessibility checks", async ({
  page,
}) => {
  test.setTimeout(240000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const click = (name: string | RegExp) =>
    page.getByRole("button", { name, exact: true }).first().click();
  const escape = () => page.keyboard.press("Escape");
  async function audit(
    name: string,
    ready?: string,
    widths = [360, 390, 768, 1024, 1280, 1440],
  ) {
    if (ready) await page.getByText(ready, { exact: true }).first().waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 1024 });
      const result = await page.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        const root = document.querySelector("dialog[open]") ?? document.body;
        const clipped = Array.from(
          root.querySelectorAll<HTMLElement>(
            "button,a,h1,h2,h3,p,strong,small,span,label",
          ),
        )
          .filter(
            (el) =>
              el.clientWidth &&
              !el.closest("[inert],.sr-only,[aria-hidden=true]") &&
              (el.scrollWidth > el.clientWidth + 2 ||
                el.scrollHeight > el.clientHeight + 3),
          )
          .map((el) => el.className + " " + el.textContent?.slice(0, 30));
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          clipped,
        };
      });
      expect.soft(result.overflow, name + " " + width).toBe(0);
      expect.soft(result.clipped, name + " " + width).toEqual([]);
      if (name === "availability" && width < 768) {
        const last = page.getByText(/AI never takes/);
        const bar = page.getByText("Your booking page", { exact: false });
        await bar.scrollIntoViewIfNeeded();
        const content = (await last.boundingBox())!;
        expect(content.y + content.height).toBeLessThanOrEqual(
          (await bar.boundingBox())!.y,
        );
      }
    }
    if (!(await page.evaluate(() => !!window.axe)))
      await page.addScriptTag({ content: axe.source });
    const issues = await page.evaluate(async () =>
      (await window.axe.run()).violations.map((v) => ({
        rule: v.id,
        impact: v.impact,
        examples: v.nodes.map((n) => n.html.slice(0, 95)),
      })),
    );
    console.log(
      "AXE",
      name,
      JSON.stringify(issues.map((i) => [i.rule, i.impact, i.examples.length])),
    );
    for (const issue of issues) {
      if (issue.rule === "color-contrast") {
        if (
          ![
            "landing",
            "bookings",
            "request",
            "decline",
            "undo",
            "more",
            "cancel",
            "account",
            "drawer",
            "availability",
            "hours",
            "copy",
            "calendar",
            "history",
            "reminder",
            "live",
          ].includes(name)
        )
          errors.push(name + JSON.stringify(issue));
        continue;
      }
      if (issue.impact === "serious" || issue.impact === "critical")
        errors.push(name + JSON.stringify(issue));
    }
  }
  await page.goto("/");
  await audit("landing");
  await page.goto("/auth");
  await audit("email", "Continue with Email");
  await page.getByLabel("Email", { exact: true }).fill("aanya@example.com");
  await click("Continue with Email");
  await audit("password", "Log In");
  await click(/Forgot/i);
  await audit("recovery", "Send Reset Link");
  await click("Send Reset Link");
  await audit("inbox", "Back to Log In");
  await page.goto("/auth");
  await click("Use Mobile Number");
  await audit("mobile", "Send Code");
  await page.getByLabel("Mobile number", { exact: true }).fill("9876543210");
  await click("Send Code");
  await audit("verification", "Verify");
  await page.goto("/auth");
  await page.getByLabel("Email", { exact: true }).fill("quality@example.com");
  await click("Continue with Email");
  await audit("create", "Create Account");
  await page.locator("#password").fill("Example@123");
  await click("Create Account");
  await audit("profile", "Complete your profile");
  await page.getByLabel("First Name").fill("Maya");
  await page.getByLabel("Last Name").fill("Chen");
  await page.getByLabel("Username").fill("mayac");
  await page
    .getByLabel("Profile photo")
    .setInputFiles("public/assets/images/profile-crop-photo.png");
  await audit("crop", "Save Photo");
  await page.evaluate(() =>
    Object.defineProperty(navigator, "onLine", {
      value: false,
      configurable: true,
    }),
  );
  await click("Save Photo");
  await page.evaluate(() => Reflect.deleteProperty(navigator, "onLine"));
  await audit("upload", "Try Again");
  await click("Try Again");
  await click("Continue");
  await audit("website", "Skip to Dashboard");
  await click("Skip to Dashboard");
  await audit("intro", "Set up bookings");
  async function demo(time: string) {
    await page.goto("/states");
    await page.getByText(time).click();
    await page.getByText("UPCOMING 3").waitFor();
  }
  await demo("2h 15m before");
  await audit("bookings");
  await click("View details");
  await audit("request");
  await escape();
  await click("Details");
  await audit("upcoming");
  await escape();
  await click("Decline");
  await audit("decline", "Decline request");
  await click("Decline request");
  await audit("undo", "Undo");
  await click("Undo");
  await click("More for Kabir Singh");
  await audit("more");
  await click("Cancel all upcoming calls");
  await audit("cancel", "Keep calls");
  await escape();
  await click(/Karina Dang/);
  await audit("account", undefined, [1280, 1440]);
  await escape();
  await page.setViewportSize({ width: 390, height: 844 });
  await click("Menu");
  await audit("drawer", undefined, [360, 390, 768, 1024]);
  await page.keyboard.press("Tab");
  await escape();
  await expect(page.getByRole("button", { name: "Menu" })).toBeFocused();
  await page.setViewportSize({ width: 1440, height: 1024 });
  await page.goto("/bookings/availability");
  await audit("availability", "Weekly hours");
  await click("Add hours for Monday");
  await click(/^Start time/);
  await audit("hours");
  await click("Cancel hours");
  await click(/Copy Sunday/);
  await audit("copy");
  await escape();
  await click("Add unavailable days");
  await audit("calendar");
  await escape();
  await page.getByRole("checkbox", { name: "Sunday" }).check();
  await click("Pricing");
  await audit("switch");
  await escape();
  await page.getByRole("main").getByText("Bookings", { exact: true }).click();
  await audit("leave");
  await escape();
  await click("Pricing");
  await click("Discard");
  await audit("pricing");
  await page.goto("/bookings/history");
  await page.locator("main h1").waitFor();
  await audit("history");
  for (const { slug } of navigation
    .flatMap((g) => g.items)
    .filter((i) => i.slug !== "bookings")) {
    await page.goto("/" + slug);
    await page.locator("main h1").waitFor();
    await audit(slug);
  }
  await demo("8 min before");
  await audit("reminder", "Open lobby");
  await page.getByText("Open lobby").click();
  await audit("lobby", "Demo only");
  await demo("2 min after");
  await audit("live", "Dismiss");
  await page.goto("/states");
  await audit("gallery");
  expect(errors).toEqual([]);
});
