# Parsowanie HTML, losowy produkt i wyszukiwanie - zadania

## Wejście na losowy produkt ze strony głównej (zadanie wspólne)

Zamiast brać ścieżkę produktu z pliku `sitemap.csv`, odczytamy linki do produktów z HTML strony głównej.

1. Pobierz stronę główną sklepu `http://<adres-sklepu>:8001/fr/`.
2. W narzędziach deweloperskich przeglądarki znajdź element z linkiem do produktu na stronie głównej i przygotuj selektor CSS, który wybiera wszystkie takie linki (np. `article a.thumbnail.product-thumbnail`).
3. Odczytaj linki metodą `response.html()`, wylosuj jeden z nich i wyślij na niego zapytanie GET.
4. Jeśli nie znaleziono żadnego linku, przerwij iterację funkcją `fail()`.
5. Dodaj `check` sprawdzający, że strona produktu zwraca status `200` i zawiera przycisk dodania do koszyka.

Do analizy:

- Czym różni się losowanie produktów ze strony głównej od losowania z pliku `sitemap.csv`? Które produkty nigdy nie zostaną wylosowane?

## Wyszukiwanie produktu (zadanie samodzielne)

1. Wyszukaj w przeglądarce dowolny produkt, np. `mug`, i w zakładce sieć sprawdź, jakie zapytanie wysyła wyszukiwarka i z jakimi parametrami.
2. Przygotuj w skrypcie tablicę kilku fraz, w tym jednej, dla której sklep nie zwraca żadnych wyników.
3. W każdej iteracji wylosuj frazę i wyślij zapytanie wyszukiwania.
4. Odczytaj z odpowiedzi listę znalezionych produktów. Jeśli lista nie jest pusta, wejdź na losowy produkt z wyników.
5. Dodaj `check` sprawdzające status odpowiedzi i to, że strona produktu zawiera nazwę wybranego produktu.

Do analizy:

- Czy wyszukiwanie bez wyników trwa tyle samo co wyszukiwanie z wynikami?
- Czy status `200` wystarczy, aby uznać wyszukiwanie za udane?

## Tagowanie i grupowanie (zadanie samodzielne)

1. Umieść kroki scenariusza w grupach `group()`: `Strona główna`, `Wyszukiwanie`, `Strona produktu`.
2. Nadaj zapytaniom o strony produktów i o wyszukiwanie stały tag `name`, np. `strona-produktu` i `wyszukiwanie`. Bez tego każdy adres produktu i każda fraza tworzą osobną serię wyników.
3. Uruchom test z 1 VU przez 2 minuty z opcją `--summary-mode=full` i odczytaj czasy odpowiedzi dla każdej grupy.

Do analizy:

- Który krok scenariusza jest najwolniejszy?
- Jak tag `name` zmienia wyniki w podsumowaniu?
