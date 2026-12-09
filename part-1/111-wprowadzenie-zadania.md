# Zadania — wprowadzenie do k6

## Przygotowanie

- Zainstaluj k6 i sprawdź, czy możesz uruchomić je z terminala.
- Przygotuj adres szkoleniowego Keycloak oraz przeglądarkę z narzędziami deweloperskimi.
- Zapoznaj się z rozdziałem o wprowadzeniu do k6.

## Zadanie 1. Sprawdzenie stabilności czasu pobierania pliku

### Cel

Uruchomisz prosty test i ocenisz powtarzalność czasów odpowiedzi przed testowaniem bardziej złożonych operacji.

### Dane wejściowe

Plik `/img/logo.png` dostępny na stronie PrestaShop. Jego adres znajdź w przeglądarce; ścieżka może zależeć od wersji i motywu aplikacji.

### Do wykonania

1. Otwórz stronę PrestaShop. Jeśli środowisko szkoleniowe korzysta z samopodpisanego certyfikatu, skonfiguruj odpowiednio dostęp do środowiska. Akceptacja certyfikatu w przeglądarce nie zmienia ustawień k6.
2. W narzędziach deweloperskich otwórz zakładkę sieciową, przeładuj stronę i znajdź plik logo. Zapisz pełny URL. Jeśli tego pliku nie ma, wybierz z prowadzącym inny mały zasób statyczny.
3. Utwórz skrypt poleceniem `k6 new` i zmodyfikuj go tak, aby pobierał plik żądaniem GET.
4. Dodaj `check` sprawdzający status `200`. Po każdym żądaniu odczekaj 5 sekund.
5. Uruchom test przez 5 minut z jednym użytkownikiem wirtualnym (VU).
6. Zapisz podsumowanie: liczbę żądań, wynik sprawdzenia statusu oraz medianę, p95 i maksymalny czas odpowiedzi.

### Kryteria ukończenia

- Skrypt pobiera wskazany plik i wykonuje pauzę 5 sekund po każdym żądaniu.
- Test używa jednego VU i ma czas trwania ustawiony na 5 minut.
- Masz zapisane wyniki oraz krótką ocenę stabilności. Jeśli pojawiły się błędy, potrafisz wskazać je w wynikach.

### Do analizy

- Jak różnią się mediana, p95 i maksymalny czas odpowiedzi?
- Czy pauza 5 sekund po odpowiedzi oznacza dokładnie jedno żądanie co 5 sekund?
- Czy stabilny czas pobierania logo wystarcza, aby uznać logowanie do aplikacji za wydajne?

### Rozszerzenie — opcjonalnie

Powtórz test bez zmiany konfiguracji i porównaj wyniki obu uruchomień.
