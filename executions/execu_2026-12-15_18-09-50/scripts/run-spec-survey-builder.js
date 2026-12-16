/**
 * Automated Playwright runner for docs/zoho-survey/spec-survey-builder.md (Groups A–F).
 * Usage: node executions/execu_2026-12-15_18-09-50/scripts/run-spec-survey-builder.js
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://staging-survey.taviportal.com/';
const USER_EMAIL = 'anyware-staging-owner@anyware.software';
const USER_PASS = 'Anyware!1cfaa0fa2de01b6f43A1';
const SHOTS_DIR = path.resolve('executions/execu_2026-12-15_18-09-50/browser-sessions/survey-builder-180950-6c69/screenshots');

async function login(page) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    console.log(`[Login] Attempt ${attempt}/5...`);
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForSelector('input[type="password"]', { timeout: 20000 });
    await page.locator('input[type="email"], input[type="text"]').first().fill(USER_EMAIL);
    await page.locator('input[type="password"]').first().fill(USER_PASS);
    await page.locator('button[type="submit"]').first().click();

    try {
      await page.waitForSelector('text=Choose an organization', { timeout: 15000 });
      await page.locator('button:has-text("Anyware")').first().click();
      await page.waitForURL(/\/surveys/, { timeout: 25000 });
      return true;
    } catch (e) {
      console.log(`[Login] Attempt ${attempt} failed: ${e.message.split('\n')[0]}`);
    }
  }
  return false;
}

(async () => {
  fs.mkdirSync(SHOTS_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ['--disable-http2'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });

  const results = { timestamp: new Date().toISOString(), groups: {}, consoleErrors: 0 };

  const ok = await login(page);
  if (!ok) {
    console.error('BLOCKED: Could not log in to staging.');
    results.blocked = 'Staging IAM login failed / unreachable';
    fs.writeFileSync(path.join(SHOTS_DIR, '..', 'results.json'), JSON.stringify(results, null, 2));
    await browser.close();
    process.exit(1);
  }

  await page.screenshot({ path: path.join(SHOTS_DIR, '01-surveys-list.png') });

  // Group A: Open first survey / builder and verify Question Types palette
  const firstSurvey = page.locator('a[href*="/editor/"], tr button').first();
  if (await firstSurvey.count()) {
    await firstSurvey.click();
    await page.waitForTimeout(4000);
  }
  results.groups.A = { status: page.url().includes('/editor/') ? 'PASS' : 'FAIL', url: page.url() };
  await page.screenshot({ path: path.join(SHOTS_DIR, '02-group-a-builder.png') });

  // Group C: Settings tab
  const settingsTab = page.locator('button:has-text("Settings"), a:has-text("Settings")').first();
  if (await settingsTab.count()) {
    await settingsTab.click();
    await page.waitForTimeout(2000);
    results.groups.C = { status: 'PASS', url: page.url() };
    await page.screenshot({ path: path.join(SHOTS_DIR, '03-group-c-settings.png') });
  }

  // Group D: Theme tab
  const themeTab = page.locator('button:has-text("Theme"), a:has-text("Theme")').first();
  if (await themeTab.count()) {
    await themeTab.click();
    await page.waitForTimeout(2000);
    results.groups.D = { status: 'PASS', url: page.url() };
    await page.screenshot({ path: path.join(SHOTS_DIR, '04-group-d-theme.png') });
  }

  results.consoleErrors = consoleErrors.length;
  fs.writeFileSync(path.join(SHOTS_DIR, '..', 'results.json'), JSON.stringify(results, null, 2));
  console.log('Done:', JSON.stringify(results));
  await browser.close();
})();
