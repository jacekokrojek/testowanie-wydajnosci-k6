# Nagrywanie zapytań i konwersja HAR do skryptu k6

## PrestaShop - dodanie produktu
Wykonaj poniższy scenariusz w przeglądarce i zapisz zapytania w pliku HAR (korzystając z eksportu lub dodatku k6 w Chrome):
1. Wejście na stronę główną
2. Wejście na stronę losowego produktu (pobranego z pliku sitemap.csv)
3. Dodanie produktu do koszyka
Korzystając z narzędzia har-to-k6 stwórz skrypt k6 z bazową wersją skryptu. Następnie sparametryzuj skrypt tak aby wybierał dowolny produkt.

## Usunięcie zapytań wynikających z przekierowań
Rozpocznij nagrywanie od wpisania w przeglądarce adresu sklepu bez wersji językowej, np. `http://<adres-sklepu>:8001/`.
1. Znajdź w pliku HAR lub w zakładce sieć zapytania, które zwróciły status `3xx`, i sprawdź ich nagłówek `Location`.
2. Wskaż w skrypcie po konwersji zapytania, które przeglądarka wykonała w wyniku tych przekierowań.
3. Uruchom skrypt z 1 VU i 1 iteracją i zapisz liczbę żądań (`http_reqs`).
4. Usuń nadmiarowe zapytania, popraw checki tak, aby oczekiwały statusu końcowej odpowiedzi, i uruchom skrypt ponownie. Porównaj liczbę żądań.

Do analizy:
- Ile zapytań wyśle k6 dla jednego wywołania `http.get()`, które kończy się przekierowaniem? Sprawdź to, uruchamiając skrypt z opcją `--http-debug`.

## PrestaShop - checkout
Wykonaj poniższy scenariusz w przeglądarce i zapisz zapytania w pliku HAR (korzystając z eksportu lub dodatku k6 w Chrome):
1. Wejście na stronę główną
2. Wejście na stronę losowego produktu
3. Dodanie produktu do koszyka
4. przejście przez proces zakupowy
Korzystając z narzędzia har-to-k6 stwórz skrypt k6 z bazową wersją skryptu. Następnie sparametryzuj skrypt tak aby wybierał dowolny produkt.
