import http from 'k6/http';
import crypto from 'k6/crypto';
import { check } from 'k6';
import { URL } from 'https://jslib.k6.io/url/1.0.0/index.js';

const baseUrl = __ENV.BASE_URL || 'https://52.59.132.57';
const username = __ENV.KEYCLOAK_USERNAME || "admin";
const password = __ENV.KEYCLOAK_PASSWORD || "admin";
const redirectUri = `${baseUrl}/admin/master/console/`;

export const options = {
  insecureSkipTLSVerify: true,
  vus: 1,
  iterations: 1,
  thresholds: {
    checks: ['rate==1'],
    http_req_failed: ['rate==0'],
  },
};

export function adminLogin() {
  if (!username || !password) {
    throw new Error('Set KEYCLOAK_USERNAME and KEYCLOAK_PASSWORD environment variables.');
  }

  const homePage = http.get(`${baseUrl}/`);
  check(homePage, {
    'site opens the admin console': (response) =>
      response.status === 200 && response.url.includes('/admin/master/console/'),
  });

  const verifier = crypto.sha256(crypto.randomBytes(32), 'base64rawurl');
  const challenge = crypto.sha256(verifier, 'base64rawurl');
  const state = crypto.sha256(crypto.randomBytes(32), 'hex');
  const nonce = crypto.sha256(crypto.randomBytes(32), 'hex');
  const authUrl = `${baseUrl}/realms/master/protocol/openid-connect/auth` +
    `?client_id=security-admin-console` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&state=${state}&response_mode=query&response_type=code&scope=openid` +
    `&nonce=${nonce}&code_challenge=${challenge}&code_challenge_method=S256`;

  const loginPage = http.get(authUrl);
  check(loginPage, {
    'login page returns HTTP 200': (response) => response.status === 200,
  });

  const loginResponse = loginPage.submitForm({
    formSelector: 'form',
    fields: { username, password },
  });

  const callbackUrl = new URL(loginResponse.url);
  const code = callbackUrl.searchParams.get('code') || '';
  const returnedState = callbackUrl.searchParams.get('state') || '';
  const codeReceived = check(loginResponse, {
    'login redirects with an authorization code': () => code.length > 0,
    'OIDC state matches': () => returnedState === state,
  });

  if (!codeReceived) {
    return;
  }

  const tokenResponse = http.post(
    `${baseUrl}/realms/master/protocol/openid-connect/token`,
    {
      grant_type: 'authorization_code',
      client_id: 'security-admin-console',
      code,
      redirect_uri: redirectUri,
      code_verifier: verifier,
    },
  );

  let accessToken = '';
  try {
    accessToken = tokenResponse.json('access_token') || '';
  } catch (_) {
    // The token endpoint may return a non-JSON error response.
  }

  const tokenReceived = check(tokenResponse, {
    'token exchange returns HTTP 200': (response) => response.status === 200,
    'token response contains an access token': () => accessToken.length > 0,
  });

  if (tokenReceived && accessToken) {
    const adminResponse = http.get(`${baseUrl}/admin/realms/master`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    check(adminResponse, {
      'admin API accepts the access token': (response) => response.status === 200,
    });
  }
}