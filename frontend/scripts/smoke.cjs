const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require(path.join(process.env.RUNNER_TEMP, 'restaurant-smoke/node_modules/playwright'));
const base = 'http://127.0.0.1:4173/';
const issues = [];

async function open(browser, mode, width = 1440) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: width <= 390 });
  page.on('pageerror', (error) => issues.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') issues.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) issues.push(response.status() + ' ' + response.url());
  });
  await page.addInitScript((result) => {
    window.locationRequests = 0;
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: result === 'unsupported' ? undefined : {
        getCurrentPosition(success, failure) {
          window.locationRequests += 1;
          window.completeLocation = () => {
            if (result === 'denied') failure({ code: 1 });
            else if (result === 'missing') success({});
            else success({ coords: { latitude: 19.076, longitude: 72.8777 } });
          };
        },
      },
    });
  }, mode);
  await page.goto(base);
  await page.getByRole('heading', { name: 'Restaurant Finder', exact: true }).waitFor();
  assert.equal(await page.evaluate(() => window.locationRequests), 0);
  return page;
}

const locationField = (page) => page.getByRole('textbox', { name: 'Location', exact: true });
const searchField = (page) => page.getByRole('searchbox', { name: /Restaurant or food/ });
const searchButton = (page) => page.getByRole('button', { name: 'Find Restaurants', exact: true });

async function locate(page, mode) {
  await page.getByRole('button', { name: 'Use My Location', exact: true }).click();
  if (mode === 'unsupported') {
    await page.getByText(/Location is unavailable/).waitFor();
    return;
  }
  assert.ok(await page.getByRole('button', { name: 'Finding location…', exact: true }).isDisabled());
  assert.equal(await page.evaluate(() => window.locationRequests), 1);
  await page.evaluate(() => window.completeLocation());
  if (mode === 'allowed') {
    await page.waitForFunction(() => document.querySelector('.location-field').value === '19.076, 72.8777');
  } else {
    await page.getByText(/Could not get your location/).waitFor();
  }
}

async function results(page, count) {
  await page.getByRole('heading', { name: `We found ${count} place${count === 1 ? '' : 's'}`, exact: true }).waitFor();
  assert.equal(await page.locator('.restaurant-card').count(), count);
}

async function verifyDesktop(browser) {
  const page = await open(browser, 'denied');
  await page.keyboard.press('Tab');
  assert.ok(await locationField(page).evaluate((el) => document.activeElement === el && getComputedStyle(el).outlineStyle === 'solid'));
  await locationField(page).fill('   ');
  await searchButton(page).click();
  await page.getByText(/Enter a city, address, or ZIP code, or use your current location/).waitFor();
  await locate(page, 'denied');
  await locationField(page).fill('Mumbai');
  assert.equal(await page.locator('.no-results, .restaurant-card').count(), 0);
  for (const [query, name] of [[' jApANese ', 'Sushi Paradise'], ['Spice Route', 'Spice Route'], ['Fish Tacos', 'Taco Fiesta']]) {
    await searchField(page).fill(query);
    await searchField(page).press('Enter');
    await results(page, 1);
    await page.getByRole('heading', { name, exact: true }).waitFor();
  }
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const menu = page.locator('.menu-button');
  assert.ok(await menu.evaluate((el) => document.activeElement === el && getComputedStyle(el).outlineStyle === 'solid'));
  await page.keyboard.press('Space');
  await page.getByText('Fish Tacos', { exact: true }).waitFor();
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Space');
  await page.getByText('Fish Tacos', { exact: true }).waitFor({ state: 'hidden' });
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  await searchField(page).fill('no such restaurant');
  assert.equal(await page.locator('.no-results').count(), 0);
  await searchButton(page).click();
  await page.getByRole('heading', { name: 'No matching restaurants', exact: true }).waitFor();
  assert.equal(await page.locator('.restaurant-card').count(), 0);
  await searchField(page).fill('');
  await searchButton(page).click();
  await results(page, 7);
  const names = await page.locator('.restaurant-card h3').allTextContents();
  await locationField(page).fill('London');
  await searchButton(page).click();
  assert.deepEqual(await page.locator('.restaurant-card h3').allTextContents(), names);
  await page.close();
  console.log('PASS keyboard focus and menus, manual fallback, case and whitespace, matching, empty, clearing, and repeat searches');
}

async function verifyLayout(browser, width) {
  const page = await open(browser, 'allowed', width);
  await locate(page, 'allowed');
  await searchButton(page).click();
  await results(page, 7);
  for (const image of await page.locator('.restaurant-card img').all()) {
    await image.scrollIntoViewIfNeeded();
    await page.waitForFunction((src) => [...document.images].some((item) => item.getAttribute('src') === src && item.complete && item.naturalWidth > 0), await image.getAttribute('src'));
    assert.ok((await image.getAttribute('alt')).length > 12);
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.restaurant-photo, input, button')].every((el) => {
      const rect = el.getBoundingClientRect();
      return rect.left >= 0 && rect.right <= innerWidth + 1 && (el.className !== 'restaurant-photo' || Math.abs(rect.width / rect.height - 1.5) < 0.08);
    })));
  const firstMenu = page.locator('.menu-button').first();
  if (width <= 390) await firstMenu.tap();
  else await firstMenu.click();
  await page.getByText('Popular items', { exact: true }).first().waitFor();
  if (width === 390 || width === 1440) {
    await page.screenshot({ path: path.join(process.env.SMOKE_SHOTS_DIR, `restaurant-${width}.png`), fullPage: true });
  }
  await page.close();
  console.log(`PASS ${width}px layout, all seven photos and alt text, granted location, and menu activation`);
}

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    await verifyDesktop(browser);
    for (const width of [320, 390, 768, 1024, 1440]) await verifyLayout(browser, width);
    for (const mode of ['unsupported', 'missing']) {
      const page = await open(browser, mode);
      await locate(page, mode);
      await locationField(page).fill('Mumbai');
      await searchButton(page).click();
      await results(page, 7);
      await page.close();
      console.log(`PASS ${mode} geolocation and manual fallback`);
    }
    assert.deepEqual(issues, [], 'Unexpected browser console, JavaScript, or HTTP errors');

    const fallback = await open(browser, 'unsupported');
    await fallback.route('**/pizza.jpg', (route) => route.abort());
    await locationField(fallback).fill('Mumbai');
    await searchField(fallback).fill('Margherita Pizza');
    await searchButton(fallback).click();
    await fallback.getByText('Photo unavailable', { exact: true }).waitFor();
    console.log('PASS image failure fallback');
  } finally {
    await browser.close();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
