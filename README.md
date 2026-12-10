# Testowanie wydajności z Grafana k6

W repozytorium znajdziesz materiały, które pomogą Ci rozpocząć pracę z narzędziem Grafana k6. W pierwszej części poznasz krok po kroku, jak wykorzystać k6 do testowania aplikacji webowych: wysyłanie zapytań, parametryzację danych, nagrywanie scenariuszy, pracę z HTML, modularyzację skryptów i raportowanie wyników. W drugiej części skupimy się na testowaniu API: autoryzacji, monitorowaniu logów w Grafana Loki, modelowaniu obciążenia, a także uruchamianiu testów w środowisku Docker i rozpraszaniu ich na wiele instancji.

## Przygotowanie

Przed warsztatem zapoznaj się z [instrukcją](./A-installation-and-verification.md) zawierającą informacje o wymaganym oprogramowaniu oraz połączeniach. Zachęcam też do zapoznania się z [podstawami języka JavaScript](./B-podstawy-JS.md) oraz [podstawami HTTP](./E-http.md), które pomogą w zrozumieniu materiału oraz pisaniu własnych testów. Jeśli planujesz budowanie rozproszonego środowiska do testów, zapoznaj się też z podstawami pracy z [Docker](./C-podstawy-docker.md) i w [środowisku k8s](./D-podstawy-k8s.md).

## Agenda

### Część 1 – testowanie aplikacji webowych

* [Wprowadzenie do k6](part-1/110-wprowadzenie.md) – [zadania](part-1/111-wprowadzenie-zadania.md)
* [Cykl życia testu](part-1/113-cykl-zycia-testu.md)
* [Raportowanie wyników](part-1/115-raportowanie.md) – [zadania](part-1/116-raportowanie-zadania.md), [skrypt](part-1/117-raportowanie-zadania.js)
* [Zapytania i odpowiedzi HTTP](part-1/120-zapytania.md) – [zadania](part-1/121-zapytania-zadania.md)
* [Dane testowe](part-1/140-dane-testowe.md) – [zadania](part-1/141-dane-testowe-zadania.md)
* [Testowanie stron WWW i formularzy](part-1/150-html.md) – [zadania](part-1/151-html-zadania.md), [skrypt](part-1/152-html-zadania.js)
* [Tagowanie i grupowanie](part-1/155-tagowanie-i-grupowanie.md)
* [Nagrywanie zapytań i konwersja HAR do skryptu k6](part-1/160-nagrywanie-zapytan.md) – [zadania](part-1/161-nagrywanie-zapytań-zadania.md), [skrypt](part-1/162-nagrywanie-zapytań-zadania.js)
* [Modularyzacja skryptów](part-1/170-modularyzacja-todo.md) – [zadania](part-1/171-modularyzacja-zadania.md), [szablon rozwiązania](part-1/172-modularyzacja-szablon/)
* [Modelowanie obciążenia](part-1/180-modelowanie-obciazenia.md)
* [Praca z k6 Studio](part-1/190-k6-studio.md) – [zadania](part-1/191-k6-studio-zadania.md)
* [Progi, własne metryki i monitoring](part-1/197-raportowanie-progi-i-monitoring.md) – [zadania](part-1/198-raportowanie-progi-i-monitoring-zadania.md)
* [Praca z XML](part-1/210-xml.md) – [zadania](part-1/211-xml-zadania.md)
* [Testy z wykorzystaniem przeglądarki](part-1/240-k6-browser.md) – [skrypt](part-1/242-k6-browser-zadania.js)

### Część 2 – testowanie API

* [Powtórzenie](part-2/215-diagnozowanie-zadania.md)
* [Monitoring z Grafana Loki](part-2/210-monitoring-loki.md) – [zadania](part-2/211-monitoring-loki-zadania.md)
* Zapytania HTTP do API (teoria: [Zapytania i odpowiedzi HTTP](part-1/120-zapytania.md)) – [zadania](part-2/221-zapytania-zadania.md)
* [Autoryzacja](part-2/230-autoryzacja.md) – zadania: [client credentials](part-2/231-autoryzacja-zadania.md), [Authorization Code Flow](part-2/233-autoryzacja-code-flow-zadania.md), [potwierdzenie maila](part-2/235-autoryzacja-email-zadania.md)
* Dane testowe w API (teoria: [Dane testowe](part-1/140-dane-testowe.md)) – [zadania](part-2/241-dane-testowe-zadania.md)
* [Modularyzacja i klient API](part-2/243-modularyzacja-api.md) – [generowanie klienta z OpenAPI](part-2/245-openapi-to-k6.md), [zadania](part-2/271-modularyzacja-zadania.md)
* Praca z HTML (teoria: [Testowanie stron WWW i formularzy](part-1/150-html.md)) – [zadania: logowanie Keycloak](part-2/249-html-zadania.md)
* [Docker i k6](part-2/250-running-in-docker.md)
* [Budowanie rozproszonego środowiska do testów](part-2/260-distributed-testing.md)
* Modelowanie obciążenia API (teoria: [Modelowanie obciążenia](part-1/180-modelowanie-obciazenia.md)) – [zadania](part-2/261-modelowanie-obciazenia-zadania.md)
* [Metryki i ich analiza](part-2/280-result-output.md)
* [k6 Agent – przygotowanie testów z pomocą AI](part-2/285-k6-agent.md)
* [Thresholds](part-2/290-tresholds.md)

Jeśli czujesz niedosyt, zachęcam Cię do odwiedzenia repozytorium [Awesome k6](https://github.com/grafana/awesome-k6).
