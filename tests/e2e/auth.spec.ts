import { test, expect } from "@playwright/test";

test.describe.configure({ mode: "serial" });

// Each test that needs OTP uses a unique email to avoid collisions
const EMAIL_PREFIX = `pw-${Date.now()}`;
const TEST_SECRET = process.env.E2E_TEST_SECRET ?? "e2e-local-dev-secret";

async function fetchOtp(
  request: import("@playwright/test").APIRequestContext,
  email: string
): Promise<string> {
  const otpResponse = await request.get(
    `/api/test/otp?email=${encodeURIComponent(email)}`,
    { headers: { "x-test-secret": TEST_SECRET } }
  );
  expect(otpResponse.ok()).toBeTruthy();
  const { otp } = await otpResponse.json();
  return otp;
}

async function signInWithOtp(
  page: import("@playwright/test").Page,
  request: import("@playwright/test").APIRequestContext,
  email: string
) {
  await page.goto("/sign-in");
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page.getByText(`We sent a code to ${email}`)).toBeVisible({
    timeout: 10000,
  });

  // Small delay to ensure OTP is stored server-side
  await page.waitForTimeout(500);

  const otp = await fetchOtp(request, email);

  await page.locator("[data-input-otp]").first().click();
  await page.keyboard.type(otp);
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page).toHaveURL("/", { timeout: 15000 });
}

test.describe("Auth Flow", () => {
  test("unauthenticated user is redirected to sign-in", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/sign-in/);
  });

  test("sign-in page renders email form", async ({ page }) => {
    await page.goto("/sign-in");
    await expect(page.getByText("Welcome")).toBeVisible();
    await expect(page.getByText("Enter your email to continue")).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Continue" })
    ).toBeVisible();
  });

  test("submitting email shows OTP step", async ({ page }) => {
    const email = `${EMAIL_PREFIX}-otp-step@test.com`;
    await page.goto("/sign-in");

    await page.getByLabel("Email").fill(email);
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByText(`We sent a code to ${email}`)).toBeVisible({
      timeout: 10000,
    });
    await expect(
      page.getByRole("button", { name: "Sign in" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Use a different email" })
    ).toBeVisible();
  });

  test("full sign-in flow with OTP", async ({ page, request }) => {
    const email = `${EMAIL_PREFIX}-full-flow@test.com`;
    await signInWithOtp(page, request, email);
  });

  test("'use a different email' returns to email step", async ({ page }) => {
    const email = `${EMAIL_PREFIX}-diff-email@test.com`;
    await page.goto("/sign-in");

    await page.getByLabel("Email").fill(email);
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByText(`We sent a code to ${email}`)).toBeVisible({
      timeout: 10000,
    });

    await page
      .getByRole("button", { name: "Use a different email" })
      .click();

    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Continue" })
    ).toBeVisible();
  });

  test("invalid OTP shows error", async ({ page }) => {
    const email = `${EMAIL_PREFIX}-invalid-otp@test.com`;
    await page.goto("/sign-in");

    await page.getByLabel("Email").fill(email);
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByText(`We sent a code to ${email}`)).toBeVisible({
      timeout: 10000,
    });

    await page.locator("[data-input-otp]").first().click();
    await page.keyboard.type("000000");

    await page.getByRole("button", { name: "Sign in" }).click();

    await expect(page.getByText(/invalid/i)).toBeVisible({ timeout: 5000 });
  });

  test("authenticated user can access dashboard content", async ({
    page,
    request,
  }) => {
    const email = `${EMAIL_PREFIX}-dashboard@test.com`;
    await signInWithOtp(page, request, email);

    await expect(page.getByText("Total Revenue")).toBeVisible({
      timeout: 5000,
    });
  });

  test("authenticated user can access settings", async ({
    page,
    request,
  }) => {
    const email = `${EMAIL_PREFIX}-settings@test.com`;
    await signInWithOtp(page, request, email);

    await page.goto("/settings");
    await expect(page.getByText("Appearance")).toBeVisible({ timeout: 5000 });
  });

  test("user can sign out and is redirected to sign-in", async ({
    page,
    request,
  }) => {
    const email = `${EMAIL_PREFIX}-signout@test.com`;
    await signInWithOtp(page, request, email);

    // Open user dropdown in sidebar footer
    const userButton = page.locator("[data-slot='dropdown-menu-trigger']").last();
    await userButton.scrollIntoViewIfNeeded();
    await userButton.click();

    // Click sign out in the dropdown
    await page.getByText("Sign out").click();

    // Should redirect to sign-in
    await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });
    await expect(page.getByText("Welcome")).toBeVisible();
  });

  test("signed-out user cannot access dashboard", async ({
    page,
    request,
  }) => {
    const email = `${EMAIL_PREFIX}-signout-check@test.com`;
    await signInWithOtp(page, request, email);

    // Sign out
    const userBtn = page.locator("[data-slot='dropdown-menu-trigger']").last();
    await userBtn.scrollIntoViewIfNeeded();
    await userBtn.click();
    await page.getByText("Sign out").click();
    await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });

    // Try to access dashboard directly
    await page.goto("/");
    await expect(page).toHaveURL(/\/sign-in/);
  });
});
