import { expect, test } from '@playwright/test';

test.describe('login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('shows required errors on an empty submit', async ({ page }) => {
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });

  test('rejects a malformed email', async ({ page }) => {
    await page.getByLabel('Email').fill('not-an-email');
    await page.getByLabel('Password', { exact: true }).fill('hunter22');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByText('Enter a valid email address')).toBeVisible();
  });

  test('toggles password visibility', async ({ page }) => {
    const password = page.getByLabel('Password', { exact: true });
    await expect(password).toHaveAttribute('type', 'password');
    await page.getByRole('button', { name: 'Show password' }).click();
    await expect(password).toHaveAttribute('type', 'text');
  });

  test('valid details continue to the dashboard', async ({ page }) => {
    await page.getByLabel('Email').fill('ava@company.com');
    await page.getByLabel('Password', { exact: true }).fill('hunter22');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('links to sign up', async ({ page }) => {
    await page.getByRole('link', { name: 'Create an account' }).click();
    await expect(page).toHaveURL(/\/signup$/);
  });
});

test.describe('signup', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/signup');
  });

  test('shows required errors on an empty submit', async ({ page }) => {
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.getByText('Full name is required')).toBeVisible();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
    await expect(page.getByText('Confirm your password')).toBeVisible();
    await expect(page.getByText('Accept the terms to continue')).toBeVisible();
  });

  test('enforces password rules and matching', async ({ page }) => {
    await page.getByLabel('Full name').fill('Ava Reed');
    await page.getByLabel('Email').fill('ava@company.com');
    await page.getByLabel('Password', { exact: true }).fill('short');
    await page.getByLabel('Confirm password').fill('different1');
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.getByText('Use at least 8 characters')).toBeVisible();
    await expect(page.getByText('Passwords do not match')).toBeVisible();
  });

  test('valid details continue to the dashboard', async ({ page }) => {
    await page.getByLabel('Full name').fill('Ava Reed');
    await page.getByLabel('Email').fill('ava@company.com');
    await page.getByLabel('Password', { exact: true }).fill('hunter22');
    await page.getByLabel('Confirm password').fill('hunter22');
    await page.getByLabel('I agree to the terms').check();
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('links back to log in', async ({ page }) => {
    await page.getByRole('link', { name: 'Log in' }).click();
    await expect(page).toHaveURL(/\/login$/);
  });
});

test('pages do not scroll sideways', async ({ page }) => {
  for (const path of ['/login', '/signup']) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  }
});

test('"Start building" on the landing page opens the login page', async ({ page }) => {
  await page.goto('/');
  const cta = page.locator('#hero').getByRole('link', { name: 'Start building' });
  await cta.click();
  await expect(page).toHaveURL(/\/login$/);
});
