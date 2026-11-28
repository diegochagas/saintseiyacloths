import { test, expect, screenshot } from "./fixtures";

// One of Seiya's schemes: the character has an encyclopedia sheet and many versions.
const SEIYA = "/classes/316";
// A character the encyclopedia has no sheet for.
const NO_SHEET = "/classes/1";

test("character page shows the encyclopedia sheet", async ({ page, errors }, testInfo) => {
  await page.goto(SEIYA);
  const ficha = page.getByTestId("ficha");
  await expect(ficha).toContainText("1.65 m");
  await expect(ficha).toContainText("December 1");
  await expect(page.getByTestId("fighting-skills").getByRole("img")).toHaveAttribute("aria-label", /Punch 5\/5/);
  await expect(page.getByTestId("saint-story")).toContainText("Graad Foundation");
  const portrait = page.getByTestId("portrait").getByRole("img");
  await expect.poll(() => portrait.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  expect(await page.getByTestId("versions-gallery").getByRole("link").count()).toBeGreaterThan(10);
  await screenshot(page, "saint-with-sheet", testInfo.project.name);
  expect(errors).toEqual([]);
});

test("character without a sheet shows Unknown instead of empty rows", async ({ page }) => {
  await page.goto(NO_SHEET);
  await expect(page.getByTestId("ficha").getByText("Unknown")).toHaveCount(8);
  await expect(page.getByTestId("fighting-skills")).toContainText("Unknown");
  await expect(page.getByTestId("portrait")).toHaveCount(0);
});

test("a version panel opens that version", async ({ page }) => {
  await page.goto(SEIYA);
  const other = page.getByTestId("versions-gallery").locator('a:not([aria-current="page"])').first();
  const href = await other.getAttribute("href");
  await other.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.getByTestId("saint-spread")).toBeVisible();
});

test("class tabs sit beside the page on desktop and above it on mobile", async ({ page }, testInfo) => {
  await page.goto(SEIYA);
  const current = page.locator('nav a[aria-current="true"]:visible');
  await expect(current).toHaveCount(1);
  const tab = await current.boundingBox();
  const spread = await page.getByTestId("saint-spread").boundingBox();
  if (testInfo.project.name === "mobile") {
    expect(tab!.y + tab!.height).toBeLessThanOrEqual(spread!.y);
  } else {
    expect(tab!.x >= spread!.x + spread!.width - 8 || tab!.x + tab!.width <= spread!.x + 8).toBe(true);
  }
});

test("classes page introduces the selected class and switches with the tabs", async ({ page, errors }) => {
  await page.goto("/classes?q=saints&p=1");
  await expect(page.getByTestId("class-intro")).toContainText("88");
  await page.locator("nav button:visible", { hasText: "Specters" }).click();
  await expect(page).toHaveURL(/q=specters/);
  await expect(page.getByTestId("class-intro")).toContainText("108");
  await expect(page.getByTestId("class-intro")).toContainText("Hades");
  expect(errors).toEqual([]);
});

test("diagram links every work to its history page", async ({ page }) => {
  await page.goto("/diagram");
  const diagram = page.getByTestId("correlation-diagram");
  expect(await diagram.getByRole("link").count()).toBe(47);
  await diagram.getByRole("link", { name: /The Lost Canvas - Gaiden|Lost Canvas Gaiden/i }).first().click();
  await expect(page).toHaveURL(/\/history\?q=7&p=1/);
});

for (const path of [SEIYA, "/classes?q=saints&p=1", "/diagram", "/"]) {
  test(`${path} has no horizontal scroll`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("footer shows the statues strip", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("img", { name: /statues of athena/i })).toBeVisible();
});

for (const list of [
  { path: "/artists", tab: "Shiori Teshirogi", url: /\/artists\?q=\d+&p=1/ },
  { path: "/history", tab: "Next Dimension", url: /\/history\?q=4&p=1/ },
]) {
  test(`${list.path} uses the same edge tabs as the classes page`, async ({ page, errors }) => {
    await page.goto(list.path);
    const tab = page.locator("nav button:visible", { hasText: list.tab }).first();
    await tab.click();
    await expect(page).toHaveURL(list.url);
    await expect(tab).toHaveAttribute("aria-current", "true");
    await expect(page.getByRole("combobox")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}
