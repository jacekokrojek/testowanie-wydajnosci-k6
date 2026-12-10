# Zadania praktyczne 

Poniżej znajdują się opisy zadań, które wykonasz w k6 na sklepie PrestaShop. Każde zadanie zawiera opis operacji, kontekst oraz informacje potrzebne do przygotowania zapytania HTTP.

## 1. Wysłanie zapytania z linkiem produktu

**Opis zadania:**

* Przygotuj zapytanie GET, którego parametrem będzie ścieżka wybranego produktu.
* Pobierz parametr z pliku sitemap.csv i wykorzystaj go w zapytaniu.

**Kontekst:**
Plik `sitemap.csv` zawiera kolumnę `url_path` ze ścieżkami stron produktów, np. `1-hummingbird-printed-t-shirt.html`. Pełny adres strony produktu powstaje przez dodanie ścieżki do adresu sklepu z wersją językową, np. `http://<adres-sklepu>:8001/fr/1-hummingbird-printed-t-shirt.html`. Wczytaj plik do `SharedArray` za pomocą biblioteki papaparse i w każdej iteracji losuj jeden wiersz. Dodaj `check` sprawdzający status `200` i to, że strona zawiera nazwę produktu. Po poprawnym wywołaniu serwer zwraca status 200 i stronę HTML produktu.

---

## 2. Wyszukiwanie na podstawie linków

**Opis zadania:**

* Przygotuj zapytanie GET, którego parametrem będzie ścieżka wybranego produktu.
* Pobierz parametr z pliku sitemap.csv, podziel parametr po znakach "-" i wykorzystaj go w zapytaniu.

**Kontekst:**
Możesz wykorzystać link produktu do wyszukiwania przygotowania fraz do wyszukiwania w sklepie. Podziel parametr po znakach "-" i wykorzystaj jeden z elementówjako słowo kluczowe do wyszukiwania (np. `split('-')[1]` pobierze z `1-hummingbird-printed-t-shirt.html` frazę `hummingbird`). Dodaj `check` sprawdzający status `200` i to, że strona zawiera nazwę produktu. Po poprawnym wywołaniu serwer zwraca status 200 i stronę HTML z wynikami wyszukiwania.

---

## 3. Wykonaj benchmark wykorzystując prosty scenariusz

**Opis zadania:**

* Przygotuj scenariusz: wejście na stronę główną, a następnie na stronę losowego produktu z pliku `sitemap.csv`.
* Uruchom test z 1 VU przez 2 minuty.
* Zapisz medianę, p95 i maksymalny czas odpowiedzi osobno dla strony głównej i dla stron produktów.

**Kontekst:**
Wyniki stron produktów trafiają do jednej metryki `http_req_duration` razem ze stroną główną. Aby je rozdzielić, nadaj żądaniom tag `name`, np. `{ tags: { name: 'strona-produktu' } }`. Dzięki temu podsumowanie pokaże wyniki dla każdego kroku osobno.

**Do analizy:**

* Czy wszystkie produkty z pliku ładują się w podobnym czasie?
* Czy wynik z jednym VU może posłużyć jako punkt odniesienia dla testu z większym obciążeniem?
