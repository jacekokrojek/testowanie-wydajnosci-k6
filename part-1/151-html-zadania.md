# Parsowanie HTML, losowy produkt i wyszukiwanie - zadania

## 1. Wejście do kategorii (zadanie wspólne)

1. Pobierz stronę główną sklepu `http://<adres-sklepu>:8001/fr/`.
2. W narzędziach deweloperskich przeglądarki znajdź element z linkiem do kategorii i dodaj krok symulujący wejście do kategorii. 
3. W narzędziach deweloperskich przeglądarki znajdź element z linkiem do podkategorii i dodaj krok symulujący wejście do kategorii. 

## 1. Wejście na losowy produkt ze strony głównej (zadanie Samodzielne)

Zamiast brać ścieżkę produktu z pliku `sitemap.csv`, odczytamy linki do produktów z HTML strony głównej.

1. Pobierz stronę główną sklepu `http://<adres-sklepu>:8001/fr/`.
2. W narzędziach deweloperskich przeglądarki znajdź element z linkiem do produktu na stronie głównej i przygotuj selektor CSS, który wybiera wszystkie takie linki (np. `article a.thumbnail.product-thumbnail`).
3. Odczytaj linki metodą `response.html()`, wylosuj jeden z nich i wyślij na niego zapytanie GET.
4. Jeśli nie znaleziono żadnego linku, przerwij iterację funkcją `fail()`.
5. Dodaj `check` sprawdzający, że strona produktu zwraca status `200` i zawiera przycisk dodania do koszyka.

Do analizy:

- Czym różni się losowanie produktów ze strony głównej od losowania z pliku `sitemap.csv`? Które produkty nigdy nie zostaną wylosowane?


## Tagowanie i grupowanie (zadanie samodzielne)

1. Umieść kroki scenariusza w grupach `group()`: `Strona główna`, `Wyszukiwanie`, `Strona produktu`.
2. Nadaj zapytaniom o strony produktów i o wyszukiwanie stały tag `name`, np. `strona-produktu` i `wyszukiwanie`. Bez tego każdy adres produktu i każda fraza tworzą osobną serię wyników.
3. Uruchom test z 1 VU przez 2 minuty z opcją `--summary-mode=full` i odczytaj czasy odpowiedzi dla każdej grupy.

Do analizy:

- Który krok scenariusza jest najwolniejszy?
- Jak tag `name` zmienia wyniki w podsumowaniu?
