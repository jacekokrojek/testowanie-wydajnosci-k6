// Scenariusz: strona główna -> wyszukiwanie -> losowy produkt z wyników.
// Uruchomienie osobno: k6 run scenarios/search.js

import { sleep } from 'k6';
import { openHomePage, search, getSearchResultLinks, openProductPage } from '../lib/shop.js';

// TODO: uzupełnij listę fraz, w tym jedną bez wyników
const phrases = [];

export function searchScenario() {
  // TODO: wylosuj frazę, wyszukaj, jeśli są wyniki - wejdź na losowy produkt
  sleep(1);
}

export const searchScenarioOptions = {
  executor: 'constant-vus',
  vus: 1,
  duration: '30s',
  exec: 'searchScenario',
};

export const options = {
  scenarios: {
    search: searchScenarioOptions,
  },
};
