import { chromium } from 'playwright';

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:5174/';

function nowIso() {
  return new Date().toISOString();
}

function truncate(s, max = 8000) {
  if (typeof s !== 'string') return String(s);
  return s.length > max ? `${s.slice(0, max)}…[truncated ${s.length - max} chars]` : s;
}

function safeUrl(u) {
  try {
    return new URL(u).toString();
  } catch {
    return String(u);
  }
}

function asText(arg) {
  if (arg == null) return String(arg);
  if (typeof arg === 'string') return arg;
  if (arg instanceof Error) return `${arg.name}: ${arg.message}\n${arg.stack ?? ''}`.trim();
  try {
    return JSON.stringify(arg);
  } catch {
    return String(arg);
  }
}

async function collectClickableTexts(page) {
  const locator = page.locator('a,button,[role="button"],[role="link"]');
  const count = await locator.count();
  const out = [];
  for (let i = 0; i < count; i++) {
    const item = locator.nth(i);
    const text = (await item.innerText().catch(() => '')).trim().replace(/\s+/g, ' ');
    if (!text) continue;
    out.push(text);
  }
  return Array.from(new Set(out)).slice(0, 200);
}

async function clickFirstMatch(page, patterns) {
  const candidates = [
    { kind: 'button', locator: () => page.getByRole('button') },
    { kind: 'link', locator: () => page.getByRole('link') },
    { kind: 'role-button', locator: () => page.locator('[role="button"]') },
    { kind: 'role-link', locator: () => page.locator('[role="link"]') },
    { kind: 'generic', locator: () => page.locator('button,a,[role="button"],[role="link"]') },
  ];

  for (const pattern of patterns) {
    for (const c of candidates) {
      const loc = c.locator().filter({ hasText: pattern }).first();
      if ((await loc.count()) > 0) {
        const text = (await loc.innerText().catch(() => '')).trim().replace(/\s+/g, ' ');
        await loc.click({ timeout: 8000 }).catch(() => null);
        return { matchedPattern: pattern.toString(), clickedKind: c.kind, clickedText: text };
      }
    }
  }

  return null;
}

async function gotoAndSettle(page, url, label, record) {
  record.events.push({ t: nowIso(), type: 'nav:start', label, url: safeUrl(url) });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => null);
  // Give React time to throw async errors or render-time warnings.
  await page.waitForTimeout(750);
  record.events.push({ t: nowIso(), type: 'nav:done', label, url: page.url() });
}

function createRunRecord() {
  return {
    baseUrl: BASE_URL,
    startedAt: nowIso(),
    endedAt: null,
    steps: [],
    events: [],
    console: [],
    pageErrors: [],
    requestFailed: [],
    badResponses: [],
  };
}

async function main() {
  const record = createRunRecord();

  // On some Apple Silicon setups, Playwright's downloaded Chromium may be x64-only in restricted
  // environments and can crash at launch. Prefer using an installed system Chrome when available.
  let browser;
  const preferredChannel = process.env.PW_CHANNEL || 'chrome';
  try {
    browser = await chromium.launch({ headless: true, channel: preferredChannel });
    record.events.push({ t: nowIso(), type: 'browser:launch', channel: preferredChannel });
  } catch (e) {
    record.events.push({
      t: nowIso(),
      type: 'browser:launch:failed',
      channel: preferredChannel,
      error: truncate(asText(e), 12000),
    });
    browser = await chromium.launch({ headless: true });
    record.events.push({ t: nowIso(), type: 'browser:launch', channel: 'bundled' });
  }

  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });

  const page = await context.newPage();

  page.on('console', (msg) => {
    const entry = {
      t: nowIso(),
      pageUrl: page.url(),
      type: msg.type(),
      text: truncate(msg.text(), 12000),
      location: msg.location?.() ?? null,
    };
    record.console.push(entry);
  });

  page.on('pageerror', (err) => {
    record.pageErrors.push({
      t: nowIso(),
      pageUrl: page.url(),
      error: truncate(asText(err), 20000),
    });
  });

  page.on('requestfailed', (req) => {
    record.requestFailed.push({
      t: nowIso(),
      pageUrl: page.url(),
      method: req.method(),
      resourceType: req.resourceType(),
      url: req.url(),
      failure: req.failure()?.errorText ?? 'unknown',
    });
  });

  page.on('response', async (res) => {
    const status = res.status();
    if (status < 400) return;
    const req = res.request();
    record.badResponses.push({
      t: nowIso(),
      pageUrl: page.url(),
      status,
      statusText: res.statusText(),
      method: req.method(),
      resourceType: req.resourceType(),
      url: res.url(),
    });
  });

  async function runFlow(name, patterns) {
    const step = {
      name,
      startUrl: null,
      clicked: null,
      endUrl: null,
      clickableTexts: [],
      notes: [],
    };
    record.steps.push(step);

    await gotoAndSettle(page, BASE_URL, `landing(${name})`, record);
    step.startUrl = page.url();

    step.clickableTexts = await collectClickableTexts(page).catch(() => []);
    const clicked = await clickFirstMatch(page, patterns);
    step.clicked = clicked;

    if (!clicked) {
      step.notes.push('No matching link/button found on landing page.');
      step.endUrl = page.url();
      return;
    }

    await page.waitForLoadState('domcontentloaded', { timeout: 15000 }).catch(() => null);
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => null);
    await page.waitForTimeout(750);
    step.endUrl = page.url();
  }

  // Landing baseline.
  await gotoAndSettle(page, BASE_URL, 'landing(baseline)', record);
  record.steps.push({
    name: 'Landing (baseline)',
    startUrl: BASE_URL,
    clicked: null,
    endUrl: page.url(),
    clickableTexts: await collectClickableTexts(page).catch(() => []),
    notes: [],
  });

  await runFlow('Civilian dashboard', [/civilian/i, /citizen/i, /public/i, /report/i, /complain/i]);
  await runFlow('Municipal dashboard', [/municipal/i, /city/i, /admin/i, /authority/i, /corporation/i]);
  await runFlow('Department dashboard', [/department/i, /\bdept\b/i, /staff/i, /officer/i, /engineer/i]);

  record.endedAt = nowIso();

  await context.close();
  await browser.close();

  // Print a compact but precise report for the calling terminal.
  const onlyErrors = record.console.filter((c) => c.type === 'error');
  const onlyWarnings = record.console.filter((c) => c.type === 'warning');

  const summary = {
    baseUrl: record.baseUrl,
    startedAt: record.startedAt,
    endedAt: record.endedAt,
    steps: record.steps,
    counts: {
      console_total: record.console.length,
      console_error: onlyErrors.length,
      console_warning: onlyWarnings.length,
      pageErrors: record.pageErrors.length,
      requestFailed: record.requestFailed.length,
      badResponses: record.badResponses.length,
    },
    console_errors: onlyErrors,
    console_warnings: onlyWarnings,
    pageErrors: record.pageErrors,
    requestFailed: record.requestFailed,
    badResponses: record.badResponses,
  };

  process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
}

main().catch((err) => {
  process.stderr.write(`${truncate(asText(err), 20000)}\n`);
  process.exitCode = 1;
});

