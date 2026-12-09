// Wspólna konfiguracja dla wszystkich scenariuszy.

// TODO: adres sklepu z wersją językową, np. http://<adres-sklepu>:8001/fr
// Pozwól nadpisać go zmienną środowiskową: k6 run -e BASE_URL=... main.js
export const BASE_URL = __ENV.BASE_URL || 'http://<adres-sklepu>:8001/fr';

// TODO: wspólne parametry zapytań, np. nagłówki
export const commonParams = {
  headers: {},
};
