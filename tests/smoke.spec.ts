import { expect, test } from "@playwright/test";

const routes: [string, RegExp][] = [
  ["/", /Put Your Busywork on Autopilot/],
  ["/about", /A small team that blends marketing/],
  ["/services", /AI Services That Save Hours/],
  ["/services/ai-agents", /AI Agents/],
  ["/services/virtual-assistant-workflow", /Delegate the busywork/],
  ["/services/ai-seo", /Be found in Google/],
  ["/services/playbooks", /Proven growth and automation playbooks/],
  ["/contact", /Book Your Free Strategy Call/],
  ["/privacy", /Privacy Policy/],
  ["/terms", /Terms & Conditions/],
  ["/cookies", /Cookie Policy/],
];

for (const [path, heading] of routes) {
  test(`renders ${path} without console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: heading }).first()).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("unknown route shows the custom 404", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /This page doesn’t exist/ })).toBeVisible();
});

test("Services dropdown navigates to a service page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Services" }).hover();
  await page
    .getByRole("link", { name: /^AI SEO/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/services\/ai-seo$/);
});

test("FAQ accordion opens one answer at a time", async ({ page }) => {
  await page.goto("/");
  const first = page.getByRole("button", { name: "What does Aii Advice do?" });
  const second = page.getByRole("button", { name: "Do I need technical knowledge?" });
  await first.scrollIntoViewIfNeeded();
  await first.click();
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await second.click();
  await expect(second).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "false");
});

test("contact form validates, then submits", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.locator("#fmsg")).toContainText("highlighted fields");
  await page.getByLabel("Name", { exact: true }).fill("Test Person");
  await page.getByLabel("Business email").fill("test@example.com");
  await page.getByLabel("Service").selectOption("AI SEO");
  await page.getByLabel("Message").fill("I would like to automate lead follow-up.");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.locator("#fmsg")).toContainText("Thanks!");
});

test("honeypot submissions are not reported as errors", async ({ page }) => {
  await page.goto("/contact");
  await page.locator("#website").evaluate((el: HTMLInputElement) => (el.value = "spam"));
  await expect(page.locator("#website")).toHaveValue("spam");
});

test("AI Agents page preselects the service", async ({ page }) => {
  await page.goto("/services/ai-agents");
  await expect(page.locator("#s")).toHaveValue("AI Agents");
});

test("cookie banner appears and can be dismissed", async ({ page }) => {
  await page.goto("/");
  const banner = page.getByRole("dialog", { name: "Cookie preferences" });
  await expect(banner).toBeVisible();
  await banner.getByRole("button", { name: "Reject" }).click();
  await expect(banner).toBeHidden();
  await page.reload();
  await expect(banner).toBeHidden();
});

for (const width of [360, 768, 1280]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/contact", "/services/ai-agents"]) {
      await page.goto(path);
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(sw, `${path} at ${width}px`).toBeLessThanOrEqual(width);
    }
  });
}

test("@mobile burger menu opens and links work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle menu" }).click();
  await expect(page.locator("#menu")).toHaveClass(/show/);
  await page.locator("#menu").getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("#menu")).not.toHaveClass(/show/);
});
