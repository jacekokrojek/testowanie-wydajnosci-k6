# Progi i własne raporty - zadania

Do zadań wykorzystaj plik główny `main.js` z zadań o modularyzacji.

## Progi i kod wyjścia (zadanie wspólne)

1. Dodaj w `options` progi (`thresholds`): p95 czasu odpowiedzi dla każdego scenariusza, np. `'http_req_duration{scenario:cart}': ['p(95)<1000']`, oraz udział udanych checków powyżej 99%.
2. Uruchom test i sprawdź w podsumowaniu, które progi zostały spełnione.
3. Sprawdź kod wyjścia k6 (`echo $?` w bash, `$LASTEXITCODE` w PowerShell).
4. Zaostrz jeden próg tak, aby nie został spełniony. Uruchom test ponownie i porównaj kod wyjścia.
5. Dla tego progu dodaj `abortOnFail: true` i `delayAbortEval: '10s'`. Sprawdź, po jakim czasie test się zatrzyma.

Do analizy:

- Komu przekazałbyś/przekazałabyś raport HTML, a komu wystarczy kod wyjścia testu?
- Co się stanie bez `delayAbortEval`, jeśli pierwsze żądania są wolniejsze od kolejnych?

## Własny raport `handleSummary()` (zadanie samodzielne)

1. Dodaj do `main.js` funkcję `handleSummary()`, która:
   - wypisuje standardowe podsumowanie w konsoli (`textSummary`),
   - zapisuje pełne wyniki do pliku `summary.json`,
   - zapisuje do pliku `wyniki.txt` krótki raport: dla każdego progu jego nazwę i informację, czy został spełniony, oraz p95 czasu odpowiedzi.
2. Uruchom test i sprawdź zawartość wszystkich plików.
3. Opcjonalnie: dodaj zapis raportu `junit.xml`.

Do analizy:

- Dlaczego po dodaniu `handleSummary()` znika domyślne podsumowanie w konsoli?
