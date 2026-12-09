# Raportowanie wyników - zadania

Do zadań wykorzystaj skrypt z poprzednich ćwiczeń, najlepiej plik główny `main.js` z zadań o modularyzacji. Ustaw czas trwania scenariuszy na co najmniej 2 minuty, aby raport zawierał wykresy.

## Raport HTML i web dashboard (zadanie wspólne)

1. W `options` ustaw `summaryTrendStats` tak, aby podsumowanie pokazywało `med`, `p(95)`, `p(99)` i `max`.
2. Uruchom test z opcją `--summary-mode=full` i znajdź w podsumowaniu wyniki dla poszczególnych scenariuszy i grup.
3. Uruchom test z włączonym web dashboardem i zapisem raportu HTML:

   ```bash
   K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=raport.html k6 run main.js
   ```

   W PowerShell ustaw zmienne poleceniem `$env:K6_WEB_DASHBOARD="true"` przed uruchomieniem testu.
4. W trakcie testu otwórz dashboard pod adresem `http://127.0.0.1:5665` i obserwuj czasy odpowiedzi oraz liczbę żądań.
5. Po zakończeniu testu otwórz plik `raport.html` i sprawdź, czy zawiera te same wyniki co podsumowanie w konsoli.

Do analizy:

- Co widać na wykresie w dashboardzie, czego nie widać w podsumowaniu końcowym?
- Czym różni się podsumowanie `compact` od `full`?

## Eksport surowych danych do CSV (zadanie samodzielne)

1. Uruchom test z zapisem surowych wyników: `k6 run --out csv=wyniki.csv main.js`.
2. Otwórz plik w arkuszu kalkulacyjnym i odfiltruj metrykę `http_req_duration`.
3. Policz medianę i p95 czasu odpowiedzi osobno dla każdego scenariusza (kolumna `scenario`) i porównaj wyniki z podsumowaniem k6.

Do analizy:

- Ile wierszy ma plik CSV po 2-minutowym teście i jak urośnie przy 50 VU przez godzinę?
