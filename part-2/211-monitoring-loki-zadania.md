# Zadania — logi Nginx w Loki i dashboard w Grafanie

## Przygotowanie

- Otwórz Grafanę pod `http://localhost:3000` (konto szkoleniowe `admin` / `admin`) lub adresem wskazanym przez prowadzącego.
- Przygotuj skrypt k6 wysyłający żądania do endpointa tokenów przez Nginx. 
- Zapoznaj się z rozdziałem o monitoringu Loki. Ustal nazwy etykiet strumieni: poniżej zakładamy `container="nginx"`.
- Zadania wykonuj kolejno. Zachowaj zapytania LogQL oraz wynikowy dashboard. We wszystkich porównywanych panelach używaj tego samego zakresu czasu i okna agregacji.

## Zadanie 1. Odnalezienie żądań w Explore

### Cel

Powiążesz ruch wygenerowany przez k6 z logami serwera widocznymi w Loki.

### Dane wejściowe

- Źródło danych: Loki.
- Selektor strumienia: `{container="nginx"}` lub odpowiednik wynikający z konfiguracji środowiska.
- Skrypt wysyłający żądania przez Nginx z aktywnym ograniczeniem ruchu.

### Do wykonania

1. Otwórz **Explore**, wybierz Loki i uruchom zapytanie wybierające strumień Nginx.
2. Uruchom skrypt k6 i zanotuj czas rozpoczęcia oraz zakończenia testu.
3. W środowisku szkoleniowym zwiększ ruch na tyle, aby przekroczyć skonfigurowany limit i otrzymać odpowiedzi `429`.
4. Ustaw zakres czasu obejmujący test, odśwież logi i odszukaj żądania zakończone `429`.
5. Zapisz użyty selektor oraz przykładowe statusy i ścieżki z logów.

### Kryteria ukończenia

- Widzisz logi Nginx z okresu uruchomienia testu.
- Potrafisz wskazać wpis odpowiadający żądaniu odrzuconemu przez limit ruchu.
- Jeśli brakuje logów lub odpowiedzi `429`, sprawdzasz zakres czasu, etykiety, trasę żądań i konfigurację limitu przed kolejnymi zadaniami.

### Do analizy

- Czy żądanie skierowane bezpośrednio do Keycloak pojawi się w logach Nginx?
- Dlaczego brak wpisów w wybranym zakresie czasu nie musi oznaczać braku ruchu?

## Zadanie 2. Filtrowanie statusów i błędów parsowania

### Cel

Odczytasz pola z logów JSON i oddzielisz błędy HTTP od błędów parsowania logów.

### Dane wejściowe

Strumień i zakres czasu z zadania 1; pole `status` w logach dostępu Nginx.

### Do wykonania

1. Dodaj parsowanie JSON i filtr pokazujący wyłącznie status `429`.
2. Przygotuj drugi wariant zapytania pokazujący statusy `>= 400`.
3. Osobnym zapytaniem wyszukaj wpisy, dla których parsowanie JSON zgłosiło błąd. Ustal ich liczbę w wybranym przedziale czasu; jeżeli używasz listy wyników, uwzględnij jej limit.
4. Przejrzyj przykłady nieparsowalnych wpisów i ustal, czy pochodzą np. z logu błędów Nginx. Jeśli takich wpisów nie ma, odnotuj ten wynik.
5. Zapisz trzy warianty zapytań i krótki opis wyników.

### Kryteria ukończenia

- Filtr `429` pokazuje tylko oczekiwany status, a filtr `>= 400` obejmuje odpowiedzi błędów HTTP.
- Masz osobne zapytanie do błędów parsowania oraz wynik analizy dla ustalonego zakresu czasu.
- Odróżniasz błąd odpowiedzi aplikacji od błędu odczytu struktury logu.

### Do analizy

- Czy linia opisująca odpowiedź `500` musi mieć błąd parsowania JSON?
- Dlaczego pojedynczy strumień kontenera może zawierać wpisy w różnych formatach?

### Podpowiedź — opcjonalnie

Wykorzystaj etap `| json` oraz pole `__error__`. Nieparsowalne linie analizuj jako logi; zapytania metryczne wymagają usunięcia błędów z przetwarzanego strumienia.

## Zadanie 3. Liczba żądań według ścieżki

### Cel

Zbudujesz panel liczący żądania bez rozbijania wyników według wartości parametrów URL.

### Dane wejściowe

- Pole logu `request_uri`, zawierające ścieżkę i ewentualny query string.
- Nazwa wyodrębnionego pola: `request_path`.
- Dashboard: **Nginx - Keycloak requests**. Jeśli nie jest dostępny, utwórz dashboard o tej nazwie.

### Do wykonania

1. Wygeneruj ruch do co najmniej dwóch ścieżek. Dla jednej z nich wykonaj żądania różniące się jedynie parametrem URL, np. pobrania zasobu statycznego z różnymi wartościami `id`.
2. Przygotuj zapytanie liczące żądania w oknie czasu i grupujące wynik według ścieżki bez query stringa.
3. Sprawdź w Explore, czy różne wartości parametrów tej samej ścieżki trafiają do jednej serii.
4. Dodaj zapytanie jako panel **Time series** do dashboardu i nadaj mu nazwę oraz jednostkę opisujące liczbę żądań w oknie czasu.
5. Zachowaj model dashboardu w pliku JSON; w zadaniu 5 zapiszesz wersję zawierającą wszystkie nowe panele.

### Kryteria ukończenia

- Panel pokazuje oddzielne serie dla ścieżek, ale nie dla różnych wartości query stringa tej samej ścieżki.
- W zapytaniu pomijasz wpisy, których nie udało się poprawnie sparsować.
- Masz działający panel i zapisane zapytanie.

### Do analizy

- Jak parametry zawierające unikalne identyfikatory wpływają na liczbę serii?
- Czy liczba żądań w oknie czasu jest tym samym co liczba żądań na sekundę?

### Podpowiedź — opcjonalnie

Wykorzystaj `count_over_time`, grupowanie po `request_path` oraz etapy `line_format` i `regexp` do usunięcia części zaczynającej się od `?`.

## Zadanie 4. Średni czas odpowiedzi według ścieżki

### Cel

Porównasz czasy obsługi różnych endpointów na podstawie logów Nginx.

### Dane wejściowe

- Logi z pola `request_time`, którego wartości wyrażone są w sekundach.
- Normalizacja ścieżki przygotowana w zadaniu 3.
- Dashboard z poprzedniego zadania.

### Do wykonania

1. Przygotuj zapytanie liczące średni `request_time` według ścieżki w wybranym oknie czasu.
2. Wyklucz błędy parsowania i konwersji pola czasu na wartość liczbową.
3. Dodaj panel **Time series**, ustaw jednostkę na sekundy i czytelnie nazwij serie.
4. Wskaż endpoint z najwyższą średnią w analizowanym okresie i porównaj obserwacje z wynikami k6.
5. Zapisz zapytanie oraz krótki wniosek. Zanotuj, czy analizowany ruch obejmował odpowiedzi `429`.

### Kryteria ukończenia

- Panel pokazuje średni czas według ścieżek bez query stringa, w poprawnej jednostce.
- Zapytanie działa bez błędów parsowania lub konwersji.
- Potrafisz wskazać najwolniejszy endpoint w badanym okresie i opisać wpływ odrzuconych żądań na interpretację wyniku.

### Do analizy

- Czy szybkie odpowiedzi `429` mogą obniżyć średni czas mimo problemów z obsługą ruchu?
- Dlaczego czas widoczny w k6 może różnić się od czasu zapisanego przez Nginx?

### Podpowiedź — opcjonalnie

Wykorzystaj `unwrap request_time` i `avg_over_time`. Jeśli logi pochodzą z wielu strumieni, zadbaj o właściwe połączenie danych: zwykła średnia ze średnich nie uwzględnia różnej liczby próbek w strumieniach.

## Zadanie 5. Percentyl czasu odpowiedzi i zapis dashboardu

### Cel

Porównasz średnią z p95 oraz zapiszesz dashboard tak, aby można było odtworzyć go z pliku.

### Dane wejściowe

- Ścieżka endpointa tokenów: `/realms/{REALM}/protocol/openid-connect/token`.
- Pole `request_time` w sekundach i kwantyl `0.95`.
- Plik środowiska szkoleniowego: `grafana-provisioning/dashboards/nginx-overview.json`.

### Do wykonania

1. Przygotuj zapytanie filtrujące endpoint tokenów i liczące p95 czasu odpowiedzi w wybranym oknie.
2. Dodaj panel **Time series**, ustaw jednostkę na sekundy i umieść go obok panelu ze średnią.
3. Porównaj średnią i p95 dla tego samego zakresu czasu, okna agregacji i zestawu statusów.
4. Wyeksportuj model JSON dashboardu. Zapisz wersję zawierającą nowe panele w `grafana-provisioning/dashboards/nginx-overview.json`, zachowując istniejące panele.
5. Wczytaj dashboard z zapisanej konfiguracji zgodnie ze sposobem uruchamiania środowiska i sprawdź obecność nowych paneli oraz poprawność źródła danych.

### Kryteria ukończenia

- Panel pokazuje p95 dla endpointa tokenów, z jednostką odpowiadającą danym.
- Masz porównanie średniej i p95 oraz krótki wniosek.
- Plik JSON zawiera wszystkie dodane panele, a dashboard odtworzony z konfiguracji wyświetla dane.

### Do analizy

- Czy niska średnia wyklucza występowanie wolnych odpowiedzi?
- Jak mała liczba żądań w oknie wpływa na interpretację p95?
- Czy można obliczyć wspólne p95, uśredniając percentyle z różnych strumieni?

### Podpowiedź — opcjonalnie

Wykorzystaj `quantile_over_time` z kwantylem `0.95`. Nie uśredniaj percentyli między strumieniami. Jeśli zapytanie zwraca kilka serii, opisz ich zakres zamiast przedstawiać je jako jeden globalny percentyl.

Zmiany wykonane w UI i plik źródłowy provisioningu mogą się różnić. Zapisanie modelu do pliku używanego przez środowisko umożliwia odtworzenie paneli; nie polegaj wyłącznie na zmianie w przeglądarce.
