/** Check the production site across a pricing boundary and a mobile viewport. */
import { expect, test } from "@playwright/test";

test("the built app applies the rule at the shipping boundary", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(246, 244, 240)",
  );
  const total = page.getByLabel("Total in dollars");
  await expect(total).toHaveText("41.00");
  await page.getByLabel("Quantity").fill("3");
  await expect(total).toHaveText("53.00");
  await page.getByLabel("Voucher").fill("400");
  await expect(total).toHaveText("50.00");
  await page.getByLabel("Voucher").fill("401");
  await expect(total).toHaveText("55.99");
});

test("the narrow layout recovers from invalid input on reset", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const total = page.getByLabel("Total in dollars");
  await expect(total).toHaveText("41.00");
  await page.getByLabel("Quantity").fill("-1");
  await expect(total).toHaveText("—");
  await expect(page.locator("pre")).toContainText("whole quantity");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(total).toHaveText("41.00");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});

test("keyboard users can reset an empty value without losing focus", async ({
  page,
}) => {
  await page.goto("/");
  const field = page.getByRole("spinbutton", { name: "Quantity" });
  await field.fill("");
  await expect(page.getByLabel("Total in dollars")).toHaveText("—");
  await page.keyboard.press("Shift+Tab");
  const reset = page.getByRole("button", { name: "Reset" });
  await expect(reset).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(field).toHaveValue("2");
  await expect(reset).toBeFocused();
});

test("the production shell loads its brand and public files", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Cart quote" })).toBeVisible();
  await expect(page.locator("header img")).toHaveJSProperty("complete", true);
  expect(
    await page
      .locator("header img")
      .evaluate((image) => (image as HTMLImageElement).naturalWidth),
  ).toBeGreaterThan(0);
  const robots = await page.request.get("/robots.txt");
  expect(await robots.text()).toContain("User-agent:");
});

test("the initial HTML includes metadata and the preview enforces the release policy", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", msg => {
    if (/content security policy/i.test(msg.text())) violations.push(msg.text());
  });
  const response = await page.goto("/");
  const headers = response!.headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  await expect(page.locator("html")).toHaveAttribute("lang", /.+/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", await page.title());
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^(noindex,nofollow|index,follow)$/);
  await expect(page.getByLabel("Total in dollars")).toHaveText("41.00");
  await page.getByRole("button", { name: "Reset" }).click();
  expect(violations).toEqual([]);
});

test("scenarios, receipt details and guide work without navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const ring = page.locator(".ribbon ellipse").first();
  const initial = await ring.getAttribute("transform");
  await page.getByRole("button", { name: "Remix the ribbon" }).click();
  await expect(ring).not.toHaveAttribute("transform", initial!);
  await page.getByRole("button", { name: "Free shipping" }).click();
  await expect(page.getByLabel("Total in dollars")).toHaveText("53.00");
  await page.getByRole("button", { name: "At threshold" }).click();
  await expect(page.getByLabel("Total in dollars")).toHaveText("50.00");
  await page.getByText("View JSON").click();
  await expect(page.locator("pre")).toContainText('"shipping": 0');
  const guide = page.getByRole("button", { name: "Quick start" });
  await guide.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(guide).toBeFocused();
  await page.getByLabel("Quantity").fill("0");
  await expect(page.getByLabel("Quantity")).toHaveAccessibleDescription(/whole quantity/);
});
