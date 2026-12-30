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
