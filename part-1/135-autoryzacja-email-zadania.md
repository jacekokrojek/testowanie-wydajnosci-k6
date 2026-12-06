# Zadania: tworzenie użytkownika, potwierdzenie maila, reset hasła

Do tych zadań potrzebny jest skonfigurowany Mailpit (patrz [README.workshop.md](../../testowanie-wydajnosci-k6-claude/keycloak-test-server/README.workshop.md) stacka) oraz Keycloak z ustawionym SMTP wskazującym na `mailpit:1025`. Podgląd przechwyconych maili: `http://<host>:8025`, API Mailpita: `http://<host>:8025/api/v1/...`.

Do wszystkich zadań potrzebny jest token administracyjny — pobierz go tak jak w poprzednich ćwiczeniach (`client-pat`, `grant_type=client_credentials`) i dołączaj jako `Authorization: Bearer {token}`.

## Utworzenie użytkownika (zadanie wspólne)

* Wykonaj zapytanie POST tworzące nowego użytkownika w realmie `sample-app`.
  * **Adres URL:** `https://{hostname}/admin/realms/sample-app/users`
  * W treści JSON ustaw co najmniej: `username`, `email`, `enabled: true`, `emailVerified: false`.
* Odczytaj z nagłówka odpowiedzi `Location` identyfikator (`id`) utworzonego użytkownika — będzie potrzebny w kolejnych zadaniach.

**Kontekst:**
Odpowiedź na `POST /users` nie zwraca body z danymi użytkownika — tylko `201 Created` i nagłówek `Location: .../users/{id}`. Stąd id trzeba wyciągnąć z nagłówka, nie z JSON-a.

## Wysłanie maila weryfikacyjnego (zadanie wspólne)

* Wykonaj zapytanie PUT wyzwalające wysyłkę maila z linkiem potwierdzającym adres e-mail.
  * **Adres URL:** `https://{hostname}/admin/realms/sample-app/users/{id}/send-verify-email`
  * Zapytanie nie ma body.

**Kontekst:**
Mail poleci przez skonfigurowany SMTP (`mailpit:1025`) i trafi do Mailpita zamiast na prawdziwą skrzynkę — dzięki temu możesz go odebrać automatycznie w kolejnym kroku.

## Odczytanie maila i wyciągnięcie linku (zadanie wspólne)

* Pobierz listę wiadomości z Mailpita: `GET http://{host}:8025/api/v1/messages`.
* Znajdź najnowszą wiadomość adresowaną do utworzonego użytkownika (pole `To` albo `Subject` w liście).
* Pobierz jej pełną treść: `GET http://{host}:8025/api/v1/message/{ID}`.
* Z pola `HTML` (albo `Text`) wyciągnij link potwierdzający — szukaj fragmentu URL zawierającego `login-actions/action-token`.
* Wykonaj `GET` na wyciągniętym linku i sprawdź status odpowiedzi.

**Kontekst:**
To jest dokładnie ten sam link, który użytkownik dostałby na prawdziwą skrzynkę i kliknął ręcznie — w teście automatyzujesz to zapytaniem HTTP zamiast klikania.

## Reset hasła przez Admin API (zadanie samodzielne)

* Wyzwól mail resetujący hasło — endpoint podobny do weryfikacji maila, ale inny:
  * **Adres URL:** `https://{hostname}/admin/realms/sample-app/users/{id}/execute-actions-email`
  * W treści JSON prześlij tablicę akcji do wykonania przez użytkownika po kliknięciu w link (sprawdź w dokumentacji Keycloaka, jak nazywa się akcja odpowiadająca za wymuszenie zmiany hasła).
* Odbierz maila z Mailpita (tak jak w poprzednim zadaniu) i wyciągnij link.
* Sprawdź, czy wejście na link zwraca formularz zmiany hasła (status 200).

## Weryfikacja czyszcząca (zadanie samodzielne)

* Napisz funkcję pomocniczą, która na końcu testu usuwa wszystkie wiadomości z Mailpita, żeby kolejne uruchomienie testu nie znalazło "starego" maila zamiast nowego.
  * **Adres URL:** `DELETE http://{host}:8025/api/v1/messages`
* Zastanów się, gdzie w strukturze testu k6 (`setup`, `teardown`, początek `default`) najlepiej umieścić to czyszczenie i dlaczego.
