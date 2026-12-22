import { expect, test } from "@playwright/test";

// Smoke test of the public shell. Only Vite runs: /api/config is mocked, and a
// visitor without a session makes no further Supabase or API requests.
test.beforeEach(async ({ page }) => {
  await page.route("**/api/config", (route) =>
    route.fulfill({ json: { url: "http://127.0.0.1:54321", publishableKey: "e2e-placeholder-key", turnstileSiteKey: "" } }),
  );
});

test("sign-in page renders and links to sign-up", async ({ page }) => {
  await page.goto("/sign-in");
  await expect(page.getByRole("heading", { level: 2, name: "Giriş yap" })).toBeVisible();
  await expect(page.getByLabel("E-posta")).toBeVisible();
  await expect(page.getByLabel("Şifre")).toBeVisible();
  await expect(page.getByRole("button", { name: "Giriş yap" })).toBeEnabled();

  await page.getByRole("link", { name: "Davetle katıl" }).click();
  await expect(page).toHaveURL(/\/sign-up$/);
  await expect(page.getByRole("heading", { level: 2, name: "Hesabını oluştur" })).toBeVisible();
  await expect(page.getByLabel("Davet kodu")).toBeVisible();
});
