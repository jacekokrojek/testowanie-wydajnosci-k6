// Funkcje wykonujące pojedyncze kroki w sklepie.
// Każda funkcja wysyła zapytanie, sprawdza odpowiedź (check) i zwraca
// odpowiedź lub dane potrzebne w kolejnym kroku.

import { BASE_URL, commonParams } from './config.js';

export function openHomePage() {
  // TODO: GET strony głównej
}

export function getRandomProductLink(homePageResponse) {
  // TODO: odczytaj linki do produktów z HTML i zwróć losowy link
}

export function openProductPage(productLink) {
  // TODO: GET strony produktu
}

export function addToCart(productPageResponse) {
  // TODO: odczytaj z odpowiedzi dane produktu i token, wyślij zapytanie dodania do koszyka
}

export function search(phrase) {
  // TODO: wyślij zapytanie wyszukiwania i zwróć odpowiedź
}

export function getSearchResultLinks(searchResponse) {
  // TODO: zwróć listę linków do znalezionych produktów
}

export function openLoginPage() {
  // TODO: GET strony logowania
}

export function login(loginPageResponse, user) {
  // TODO: wyślij formularz logowania z danymi użytkownika
}

export function openMyAccount() {
  // TODO: GET strony "Moje konto", sprawdź, czy użytkownik jest zalogowany
}
