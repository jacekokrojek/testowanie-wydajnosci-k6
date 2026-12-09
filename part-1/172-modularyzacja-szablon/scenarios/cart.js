// Scenariusz: strona główna -> losowy produkt -> dodanie do koszyka.
// Uruchomienie osobno: k6 run scenarios/cart.js

import { sleep } from 'k6';
import { openHomePage, getRandomProductLink, openProductPage, addToCart } from '../lib/shop.js';

export function cartScenario() {
  // TODO: wywołaj kolejne kroki, użyj group() dla każdego kroku
  sleep(1);
}

export const cartScenarioOptions = {
  executor: 'constant-vus',
  vus: 1,
  duration: '30s',
  exec: 'cartScenario',
};

export const options = {
  scenarios: {
    cart: cartScenarioOptions,
  },
};
