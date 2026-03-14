import { test, expect } from "@playwright/test";

test("registration happy path smoke test", async ({ page }) => {
  await page.goto("http://localhost:3000/register.html");

  // Fill the registration form with unique email
  const uniqueEmail = `test${Date.now()}@example.com`;
  await page.locator('input[name="email"]').fill(uniqueEmail);
  await page.locator('input[name="displayedName"]').fill("Test User");
  await page.locator('input[name="password"]').fill("password123");

  // Submit the form
  await page.getByRole("button", { name: "Create Account" }).click();

  // For smoke test, verify that the form submission completes without error
  // Assuming success redirects to login or dashboard, or shows success message
  // Since exact behavior unknown, check that we're no longer on the register page
  await expect(page).not.toHaveURL("http://localhost:3000/register.html");
});
