# Wysyłanie zapytań HTTP - zadania

## Pobranie strony głównej (zadanie wspólne)

Wyślij zapytanie GET na http://18.156.71.225:8001/fr/

## Pobranie strony produktu (zadanie samodzielne)

Wyślij zapytanie GET na http://18.156.71.225:8001/fr/<produkt_link>

Wyświetl odpowiedź i przeanalizuj szczegóły. 

## Asercje

Dodaj asercje sprawdzające kody odpowiedzi, czas poniżej 100ms oraz wybrany inny element odpowiedzi

## Baseline strony głównej (zadanie samodzielne)

Baseline to pomiar czasów odpowiedzi  przy minimalnym obciążeniu. Jego wynik jest punktem odniesienia: porównasz z nim wyniki kolejnych testów z większym obciążeniem oraz testów po zmianach w aplikacji.

1. Uruchom skrypt ze strony głównej z 1 VU przez 2 minuty, z pauzą 1 sekundy po każdej iteracji.
2. Zapisz liczbę żądań, wynik checków oraz medianę, p95 i maksymalny czas odpowiedzi. To Twój baseline.
3. Otwórz stronę główną w przeglądarce z włączoną zakładką sieć. Zobacz, ile żądań wysyła przeglądarka (CSS, JS, obrazy), a ile wysyła Twój skrypt.
4. Dodaj do skryptu pobieranie kilku zasobów statycznych ze strony głównej (np. arkusz CSS, plik JS, logo), uruchom test ponownie i porównaj wyniki z baseline.

Do analizy:

- Czy czas z baseline odpowiada czasowi, który widzi użytkownik w przeglądarce?
- Kiedy warto pobierać w teście zasoby statyczne, a kiedy lepiej je pominąć?
- Czy próg 100 ms z asercji jest realny dla tej strony?

