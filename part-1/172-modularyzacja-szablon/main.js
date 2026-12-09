// Plik główny: uruchamia wszystkie scenariusze w jednym teście.
// k6 run main.js
// k6 run --scenario search main.js

// Funkcje wskazywane w polu exec muszą być eksportami uruchamianego pliku,
// dlatego re-eksportujemy je zamiast zwykłego importu.
export { cartScenario } from './scenarios/cart.js';
export { searchScenario } from './scenarios/search.js';
export { loginScenario } from './scenarios/login.js';

import { cartScenarioOptions } from './scenarios/cart.js';
import { searchScenarioOptions } from './scenarios/search.js';
import { loginScenarioOptions } from './scenarios/login.js';

export const options = {
  scenarios: {
    cart: cartScenarioOptions,
    search: searchScenarioOptions,
    login: loginScenarioOptions,
  },
  // TODO (zadanie samodzielne): progi dla poszczególnych scenariuszy
  thresholds: {},
};
