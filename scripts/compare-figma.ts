import { liveAvailability } from "./live-availability";
import { chromium } from "@playwright/test";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

async function compare() {
  const target = process.argv[2];
  const live = target.endsWith("-live");
  const id = live ? target.slice(0, -5) : target;
  const frames: {
    id: string;
    width: number;
    height: number;
    reference: string;
    route: string;
  }[] = JSON.parse(await readFile("design/manifest.json", "utf8"));
  const frame = frames.find((item) => item.id === id);
  if (!frame) throw new Error("Choose a manifest frame ID");
  const browser = await chromium.launch({
    channel:
      process.env.BROWSER_CHANNEL ||
      (process.platform === "win32" ? "chrome" : undefined),
  });
  try {
    const page = await browser.newPage({
      viewport: { width: frame.width, height: frame.height },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const response = await page.goto(
      (process.env.COMPARE_URL || "http://localhost:3000") +
        (live ? "/states" : frame.route),
    );
    if (!response?.ok())
      throw new Error("Frame route failed: " + response?.status());
    if (live) {
      await page.getByRole("link", { name: "2h 15m before" }).click();
      await page
        .getByRole("heading", { name: "Bookings", exact: true })
        .waitFor();
      await page.mouse.move(0, 0);
    }
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, (img) => img.decode()));
    });
    if (["C23", "C36", "C27", "C41", "C42"].includes(id))
      await page.locator("dialog[open]").waitFor();
    if (id === "C25") await page.locator('[data-ready="true"]').waitFor();
    if (id === "3f-crop")
      await page
        .getByRole("button", { name: "Save Photo" })
        .and(page.locator(":enabled"))
        .waitFor();
    const out = "design/comparisons/" + target;
    await mkdir(out, { recursive: true });
    const actual = PNG.sync.read(
      await page.screenshot({
        path: out + "/actual.png",
        animations: "disabled",
        caret: "initial",
      }),
    );
    const expected = PNG.sync.read(await readFile(frame.reference));
    const regions: [string, number, number, number, number][] = [
      ["full", 0, 0, frame.width, frame.height],
    ];
    if (id === "L0")
      regions.push(
        ["header", 0, 0, 1440, 65],
        ["hero", 220, 145, 1000, 314],
        ["media", 220, 459, 1000, 460],
      );
    if (id === "3a")
      regions.push(
        ["card", 440, 174, 560, 612],
        ["input", 489, 447, 462, 56],
        ["button", 489, 526, 462, 48],
      );
    if (id === "3b")
      regions.push(["card", 440, 250, 560, 480], ["input", 489, 501, 462, 56]);
    if (id === "C1")
      regions.push(
        ["sidebar", 0, 0, 266, 1024],
        ["request", 300, 381, 736, 200],
        ["next-call", 1060, 309, 340, 192],
        ["stats", 300, 119, 1093, 134],
        ["second-request", 300, 593, 736, 170],
        ["upcoming", 300, 817, 736, 207],
        ["agent", 1060, 516, 340, 60],
      );
    for (const [region, left, top, width, height] of regions) {
      const ref = new PNG({ width, height }),
        shot = new PNG({ width, height }),
        diff = new PNG({ width, height });
      PNG.bitblt(expected, ref, left, top, width, height, 0, 0);
      PNG.bitblt(actual, shot, left, top, width, height, 0, 0);
      const pixels = pixelmatch(ref.data, shot.data, diff.data, width, height, {
        threshold: 0.1,
      });
      await writeFile(out + "/" + region + "-diff.png", PNG.sync.write(diff));
      console.log(
        target,
        region,
        pixels,
        ((100 * pixels) / (width * height)).toFixed(3) + "%",
      );
    }
    if (
      [
        "C25",
        "C26",
        "C26b",
        "C27",
        "C40",
        "C40b",
        "C41",
        "C42",
        "C0",
        "C5",
      ].includes(id)
    )
      await liveAvailability(page, id, out);
  } finally {
    await browser.close();
  }
}
compare().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
