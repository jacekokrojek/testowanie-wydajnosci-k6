// Dane testowe współdzielone przez scenariusze.
// Pliki wczytujemy w kodzie init (poza funkcjami scenariuszy) do SharedArray,
// dzięki czemu wszystkie VU korzystają z jednej kopii danych.

import { SharedArray } from 'k6/data';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';

// Ścieżki produktów z pliku sitemap.csv (kolumna url_path),
// np. "1-hummingbird-printed-t-shirt.html".
export const products = new SharedArray('products', function () {
  const rows = papaparse.parse(open('../../sitemap.csv'), {
    header: true,
    skipEmptyLines: true,
  }).data;

  return rows.map((row) => row.url_path).filter((path) => path);
});

// TODO: wczytaj dane użytkowników (login, hasło) z pliku CSV lub JSON
export const users = [];

export function randomProduct() {
  return products[Math.floor(Math.random() * products.length)];
}

export function randomUser() {
  // TODO: zwróć losowego użytkownika z tablicy users
}
