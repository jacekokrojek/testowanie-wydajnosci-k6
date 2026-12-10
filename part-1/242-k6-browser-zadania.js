import http from 'k6/http';
import { sleep, check, group } from 'k6';
import { browser } from 'k6/browser';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';
import { SharedArray } from 'k6/data';

const BASE_URL = 'http://18.156.71.225:8001';
const DURATION = '1m';

const sharedData = new SharedArray('Shared URLs', function () {
  return papaparse.parse(open('sitemap.csv'), { header: true }).data;
});

export const options = {
  scenarios: {
    browser_scenario: {
      executor: 'constant-vus',
      vus: 1,
      duration: DURATION,
      exec: 'browserTest',
      options: { browser: { type: 'chromium' } },
    },
    http_scenario: {
      executor: 'constant-vus',
      vus: 10,
      duration: DURATION,
      exec: 'httpTest',
    },
  },
  // Progi z filtrem po tagu tworzą submetryki widoczne w podsumowaniu per strona
  thresholds: {
    'browser_web_vital_lcp{url:home}':     ['p(75)<2500'],
    'browser_web_vital_lcp{url:product}':  ['p(75)<2500'],
    'browser_web_vital_fcp{url:home}':     ['p(75)<1800'],
    'browser_web_vital_fcp{url:product}':  ['p(75)<1800'],
    'browser_web_vital_ttfb{url:home}':    ['p(75)<800'],
    'browser_web_vital_ttfb{url:product}': ['p(75)<800'],
    'browser_web_vital_cls{url:home}':     ['p(75)<0.1'],
    'browser_web_vital_cls{url:product}':  ['p(75)<0.1'],
    'browser_web_vital_inp{url:home}':     ['p(75)<200'],
  },
};

// ---------- Scenariusz przeglądarkowy  ----------
export async function browserTest() {
  const page = await browser.newPage();

  page.on('metric', (metric) => {
    metric.tag({ name: 'home',     matches: [{ url: /\/fr\/$/ }] });
    metric.tag({ name: 'product',  matches: [{ url: /\/fr\/.+\.html/ }] });
  });

  try {
    await page.goto(`${BASE_URL}/fr/`);

    await page.waitForTimeout(1583);

    await Promise.all([
      page.waitForNavigation(),
      page
        .locator('.row > div:nth-of-type(1) > .product-miniature .thumbnail')
        .click(),
    ]);

  } finally {
    await page?.close();
  }
}

// ---------- Scenariusz HTTP ----------
export function httpTest() {
  let response;

  group(`page_1 - ${BASE_URL}/`, function () {
    response = http.get(`${BASE_URL}/`);
    check(response, { 'status is 200': (res) => res.status === 200 });
  });

  group(`page_2 - ${BASE_URL}/fr/product_link`, function () {
    const rand = Math.floor(Math.random() * sharedData.length);
    response = http.get(`${BASE_URL}/fr/` + sharedData[rand].url_path);
    check(response, { 'status is 200': (res) => res.status === 200 });
  });

  sleep(1);
}
