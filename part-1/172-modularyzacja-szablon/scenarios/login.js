// Scenariusz: strona główna -> logowanie -> "Moje konto".
// Uruchomienie osobno: k6 run scenarios/login.js

import { sleep } from 'k6';
import { openHomePage, openLoginPage, login, openMyAccount } from '../lib/shop.js';
import { randomUser } from '../lib/data.js';

export function loginScenario() {
  // TODO: wylosuj użytkownika, zaloguj się i otwórz stronę "Moje konto"
  sleep(1);
}

export const loginScenarioOptions = {
  executor: 'constant-vus',
  vus: 1,
  duration: '30s',
  exec: 'loginScenario',
};

export const options = {
  scenarios: {
    login: loginScenarioOptions,
  },
};
