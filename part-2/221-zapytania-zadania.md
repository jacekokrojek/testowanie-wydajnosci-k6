# Wysyłanie zapytań HTTP - zadania

## Pobranie informacji o realm (zadanie wspólne)

Wyślij zapytanie GET na https://<ip>/realms/{realm}

## Pobranie informacji o publicznych endpointach (zadanie samodzielne)

Wyślij zapytanie GET na https://<ip>/realms/{realm}/.well-known/openid-configuration

Wyświetl odpowiedź i przeanalizuj szczegóły. Pobierz do zmiennej atrybut **token_endpoint**

## Asercje

Dodaj asercje sprawdzające kody odpowiedzi, czas poniżej 100ms oraz wybrany inny element odpowiedzi

