import { expect, test, type Page } from "@playwright/test";
import { projects } from "../content/projects";

/** Fails the test on any uncaught error or console error (except analytics, absent outside Vercel). */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/_vercel\/insights|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  return errors;
}

test.describe("home pages", () => {
  for (const [path, lang, cta] of [["/", "fr", "Ouvrir mon Mac"], ["/en", "en", "Open my Mac"]] as const) {
    test(`${path} renders in ${lang} without errors`, async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.getByRole("heading", { level: 1 })).toContainText("Achille");
      await expect(page.getByRole("link", { name: new RegExp(cta) }).first()).toBeVisible();
      await expect(page.locator("#contact")).toBeAttached();
      expect(errors).toEqual([]);
    });
  }

  test("hero fills exactly one screen on desktop", async ({ page, isMobile }) => {
    test.skip(isMobile, "on mobile the hero grows with its content");
    await page.goto("/");
    const { h, vh } = await page.evaluate(() => ({ h: document.querySelector("main section")!.getBoundingClientRect().height, vh: innerHeight }));
    expect(Math.round(h)).toBe(vh);
  });

  test("no horizontal scroll", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });
});

test.describe("case studies", () => {
  for (const p of projects) {
    test(`${p.id} has a page in FR and EN`, async ({ page }) => {
      const errors = watchErrors(page);
      for (const [url, lang] of [[`/projets/${p.id}`, "fr"], [`/en/projects/${p.id}`, "en"]] as const) {
        const res = await page.goto(url);
        expect(res?.status()).toBe(200);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.title[lang]);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(url + "$"));
      }
      expect(errors).toEqual([]);
    });
  }

  test("every screenshot loads", async ({ page }) => {
    for (const img of projects.flatMap((p) => p.images ?? [])) {
      const res = await page.request.get(img.src);
      expect(res.status(), img.src).toBe(200);
    }
  });
});

test("command palette opens with the keyboard and navigates", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard shortcut");
  await page.goto("/");
  await page.keyboard.press("ControlOrMeta+k");
  const box = page.getByRole("combobox");
  await expect(box).toBeFocused();
  await box.fill("dajuma");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projets\/dajuma$/);
});

test("unknown URLs get the custom 404", async ({ page }) => {
  const res = await page.goto("/cette-page-nexiste-pas");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("n’existe pas");
});

test("the Mac version loads", async ({ page }) => {
  const errors = watchErrors(page);
  const res = await page.goto("/mac/");
  expect(res?.status()).toBe(200);
  await expect(page.locator("#root")).not.toBeEmpty();
  expect(errors).toEqual([]);
});

test("SEO files list every case study", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const p of projects) expect(sitemap).toContain(`/projets/${p.id}`);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect((await request.get("/.well-known/security.txt")).status()).toBe(200);
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["permissions-policy"]).not.toContain("interest-cohort");
});

test("the Mac has its own strict CSP", async ({ request }) => {
  const h = (await request.get("/mac/")).headers();
  expect(h["content-security-policy"]).toContain("script-src 'self'");
  expect(h["content-security-policy"]).not.toContain("'unsafe-eval'");
  // the CV app embeds the PDF with <object>
  expect(h["content-security-policy"]).toContain("object-src 'self'");
});

test("music search route validates its input", async ({ request }) => {
  const res = await request.get("/api/music/search?q=a");
  expect(res.ok()).toBe(true);
  expect((await res.json()).data).toEqual([]);
});

test("the colour picker closes with Escape and gives focus back", async ({ page }) => {
  await page.goto("/");
  const btn = page.getByRole("button", { name: "Couleurs", exact: true });
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await expect(btn).toBeFocused();
});

test("no availability date anywhere on the site", async ({ request }) => {
  for (const url of ["/", "/en", ...projects.flatMap((p) => [`/projets/${p.id}`, `/en/projects/${p.id}`])]) {
    expect(await (await request.get(url)).text(), url).not.toMatch(/disponible dès|available from|2027/i);
  }
});

test("project captures are kept out of image search", async ({ request }) => {
  for (const url of [projects.flatMap((p) => p.images ?? [])[0].src, "/og-share.png"])
    expect((await request.get(url)).headers()["x-robots-tag"]).toContain("noimageindex");
});

test("search results show the meta description, not the profile text", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /^Achille Balme, développeur full stack/);
  await expect(page.locator("section[data-nosnippet] #profil")).toBeAttached();
});
