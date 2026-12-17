import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { gallery } from "../src/fixtures/gallery";

async function capture() {
  const browser = await chromium.launch({
    channel: process.platform === "win32" ? "chrome" : undefined,
  });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await mkdir("public/states", { recursive: true });
    for (const id of Object.keys(gallery)) {
      const height =
        id === "L0"
          ? 1396
          : id === "3g"
            ? 1168
            : ["C32", "C48", "C49", "C50"].includes(id)
              ? 1202
              : id.startsWith("C")
                ? 1024
                : 960;
      await page.setViewportSize({ width: 1440, height });
      const response = await page.goto(
        (process.env.COMPARE_URL ?? "http://localhost:3000") + "/states/" + id,
      );
      if (!response?.ok()) throw Error(id);
      if (["C23", "C36", "C27", "C41", "C42"].includes(id))
        await page.locator("dialog[open]").waitFor();
      if (id === "C25") await page.locator('[data-ready="true"]').waitFor();
      if (id === "3f-crop")
        await page
          .locator("button:enabled")
          .filter({ hasText: "Save Photo" })
          .waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(Array.from(document.images, (img) => img.decode()));
      });
      const png = await page.screenshot({ animations: "disabled" });
      const webp = await page.evaluate(async (data) => {
        const img = new Image();
        img.src = "data:image/png;base64," + data;
        await img.decode();
        const canvas = document.createElement("canvas");
        canvas.width = 576;
        canvas.height = Math.round(img.height * 0.4);
        const ctx = canvas.getContext("2d")!;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        for (const quality of [0.9, 0.8, 0.7, 0.6, 0.5]) {
          const encoded = canvas.toDataURL("image/webp", quality).split(",")[1];
          if (atob(encoded).length < 25000) return encoded;
        }
        throw Error("Thumbnail exceeds 25 KB");
      }, png.toString("base64"));
      await writeFile(
        "public/states/" + id + ".webp",
        Buffer.from(webp, "base64"),
      );
    }
  } finally {
    await browser.close();
  }
}
void capture();
