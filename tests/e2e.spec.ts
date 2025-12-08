import { test, expect } from '@playwright/test';

const FRONTEND_URL = 'http://localhost:8001';
const BASE_URL = 'http://localhost:8000';

let loginEmail = "playwright_user@example.com";
let loginPassword = "password123";

// Create a user BEFORE running login tests
test.beforeAll(async () => {
  await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: loginEmail,
      password: loginPassword,
      confirm: loginPassword
    })
  });
});

test.describe('User Auth Flow', () => {

  test('✅ Successful registration', async ({ page }) => {
    await page.goto(`${FRONTEND_URL}/register.html`);

    // generate a unique email so the test ALWAYS passes
    const uniqueEmail = `test_${Date.now()}@example.com`;

    await page.fill('#register-email', uniqueEmail);
    await page.fill('#register-password', 'password123');
    await page.fill('#register-confirm', 'password123');
    await page.click('#register-btn');

    await page.waitForTimeout(500);
    const message = await page.textContent('#register-message');

    expect(message).toContain('Registered successfully');
  });

  test('❌ Registration fails with short password', async ({ page }) => {
    await page.goto(`${FRONTEND_URL}/register.html`);

    await page.fill('#register-email', 'shortpass@example.com');
    await page.fill('#register-password', '123');
    await page.fill('#register-confirm', '123');
    await page.click('#register-btn');

    await page.waitForTimeout(500);
    const message = await page.textContent('#register-message');
    
    expect(message).toContain('at least 6 characters');
  });

  test('✅ Successful login', async ({ page }) => {
    await page.goto(`${FRONTEND_URL}/login.html`);

    await page.fill('#login-email', loginEmail);
    await page.fill('#login-password', loginPassword);
    await page.click('#login-btn');

    await page.waitForTimeout(500);
    const message = await page.textContent('#login-message');

    expect(message).toContain('Logged in successfully');
  });

  test('❌ Login fails with wrong password', async ({ page }) => {
    await page.goto(`${FRONTEND_URL}/login.html`);

    await page.fill('#login-email', loginEmail);
    await page.fill('#login-password', 'wrongpass');
    await page.click('#login-btn');

    await page.waitForTimeout(500);
    const message = await page.textContent('#login-message');

    expect(message).toContain('Invalid credentials');
  });

});
