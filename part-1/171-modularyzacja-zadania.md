# Modularyzacja scenariuszy - zadania

Szablon rozwiązania znajdziesz w katalogu [172-modularyzacja-szablon](172-modularyzacja-szablon/). Zawiera strukturę plików i puste funkcje. Uzupełnij je kodem z poprzednich ćwiczeń.

```text
172-modularyzacja-szablon/
├── lib/
│   ├── config.js        adres sklepu i wspólne parametry
│   ├── data.js          dane testowe (produkty, użytkownicy)
│   └── shop.js          funkcje wykonujące kroki w sklepie
├── scenarios/
│   ├── cart.js          scenariusz: dodanie produktu do koszyka
│   ├── search.js        scenariusz: wyszukiwanie produktu
│   └── login.js         scenariusz: logowanie użytkownika
└── main.js              plik główny łączący wszystkie scenariusze
```

## Złożenie scenariuszy w jeden test (zadanie wspólne)

1. Przenieś do `lib/shop.js` kod kroków z poprzednich ćwiczeń: strona główna, strona produktu, dodanie do koszyka, wyszukiwanie, logowanie. Każdy krok to osobna funkcja, która zwraca odpowiedź lub odczytane dane.
2. Przenieś adres sklepu do `lib/config.js`. Adres powinien dać się podać zmienną środowiskową `BASE_URL`.
3. W `lib/data.js` wczytywanie produktów z `sitemap.csv` jest już gotowe. Na jego wzór dodaj wczytywanie pliku z użytkownikami.
4. Uzupełnij funkcje scenariuszy w katalogu `scenarios/`, korzystając z funkcji z `lib/shop.js`.
5. Uruchom każdy plik scenariusza osobno, np. `k6 run scenarios/cart.js`.
6. Uruchom plik główny `k6 run main.js` i sprawdź w podsumowaniu, że wykonały się wszystkie trzy scenariusze.

Do analizy:

- Dlaczego w `main.js` funkcje scenariuszy są re-eksportowane (`export { ... } from`), a konfiguracje zwyczajnie importowane?
- Co się stanie, gdy w `main.js` zamienisz re-eksport funkcji na zwykły `import`?

## Selektywne uruchamianie scenariuszy (zadanie samodzielne)

1. Uruchom z pliku głównego tylko scenariusz wyszukiwania, korzystając z flagi `--scenario`.
2. Uruchom razem scenariusze koszyka i logowania.
3. Dodaj w `main.js` progi (`thresholds`) dla każdego scenariusza, np. `'http_req_duration{scenario:cart}': ['p(95)<1000']`. Uruchom wybrany scenariusz i sprawdź, co k6 robi z progami pominiętych scenariuszy.
4. Zmień obciążenie scenariusza wyszukiwania tak, aby startował 30 sekund po pozostałych (opcja `startTime`).

Do analizy:

- Kiedy wygodniej uruchomić scenariusz z jego własnego pliku, a kiedy z pliku głównego z flagą `--scenario`?
