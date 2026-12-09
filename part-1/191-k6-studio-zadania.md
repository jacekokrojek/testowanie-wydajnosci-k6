# k6 Studio - zadania

## Przygotowanie

Zainstaluj k6 Studio ze strony [https://github.com/grafana/k6-studio/releases](https://github.com/grafana/k6-studio/releases) i sprawdź, czy możesz uruchomić nagrywanie.

## Dodanie produktu do koszyka (zadanie wspólne)

Powtórzymy scenariusz z zadania o nagrywaniu HAR, tym razem w k6 Studio.

1. Rozpocznij nagrywanie i wykonaj scenariusz: wejście na stronę główną, wejście na stronę produktu, dodanie produktu do koszyka. Każdy krok zapisz w osobnej grupie.
2. Po zakończeniu nagrania przejrzyj zapytania i znajdź zapytanie dodające produkt do koszyka.
3. W Test Generator odfiltruj zapytania do innych domen i dodaj checki na kody odpowiedzi.
4. Znajdź w nagraniu token, który zapytanie dodania do koszyka przesyła na serwer (np. `token` lub `static_token`). Dodaj regułę korelacji, która odczytuje go z wcześniejszej odpowiedzi.
5. Zwaliduj skrypt w k6 Studio i sprawdź, czy produkt trafia do koszyka.
6. Wyeksportuj skrypt i uruchom go poleceniem `k6 run`.

Do analizy:

- Porównaj wyeksportowany skrypt ze skryptem wygenerowanym przez `har-to-k6`. Co musiałeś/aś poprawić ręcznie w jednym, a czego nie trzeba było poprawiać w drugim?

## Logowanie użytkownika (zadanie samodzielne)

1. Nagraj w k6 Studio scenariusz: wejście na stronę główną, przejście do strony logowania, zalogowanie się na konto klienta sklepu (dane otrzymasz od prowadzącego), wejście na stronę „Moje konto”.
2. W Test Generator dodaj plik CSV z danymi kilku użytkowników i użyj ich w zapytaniu logowania zamiast danych z nagrania.
3. Dodaj korelację tokenu formularza logowania, jeśli formularz go zawiera.
4. Dodaj check sprawdzający, że po zalogowaniu strona zawiera imię i nazwisko zalogowanego użytkownika.
5. Zwaliduj skrypt, wyeksportuj go i uruchom z 2 VU przez 1 minutę.

Do analizy:

- Skąd wiadomo, że logowanie się udało, skoro błędne logowanie też może zwrócić status `200`?
- Co się stanie, gdy kilku VU zaloguje się jednocześnie na to samo konto?
