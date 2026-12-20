// Takes fresh desktop (1440×900) and mobile (390×844 @2x) screenshots of every project that has a `shotUrl`
// in content/projects.ts, and writes them to public/projets/<id>-desktop.webp / -mobile.webp.
// Run: npm run screenshots   (used weekly by .github/workflows/screenshots.yml)
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { projects } from "../content/projects.ts";

const only = process.argv.slice(2); // optional: project ids
const targets = projects.filter((p) => p.shotUrl && (!only.length || only.includes(p.id)));
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
let failed = 0;

for (const p of targets) {
  for (const [device, viewport, scale, mobile, quality] of [["desktop", { width: 1440, height: 900 }, 1, false, 80], ["mobile", { width: 390, height: 844 }, 2, true, 78]]) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: scale, isMobile: mobile, locale: "fr-CH", reducedMotion: "reduce" });
    const page = await ctx.newPage();
    try {
      await page.goto(p.shotUrl, { waitUntil: "networkidle", timeout: 45_000 });
      await page.waitForTimeout(2500); // let hero animations settle
      const png = await page.screenshot();
      await sharp(png).webp({ quality }).toFile(`public/projets/${p.id}-${device}.webp`);
      console.log(`✓ ${p.id} ${device}`);
    } catch (e) {
      failed++;
      console.error(`✗ ${p.id} ${device}: ${e.message}`);
    } finally {
      await ctx.close();
    }
  }
}
await browser.close();
process.exit(failed ? 1 : 0);
