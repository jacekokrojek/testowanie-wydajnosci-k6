# Nagrywanie zapytań i konwersja HAR do skryptu k6

W tym rozdziale omówię, jak wykorzystać możliwość nagrania ruchu HTTP w przeglądarce i przekształcenia go w test wydajnościowy w narzędziu k6. To podejście bywa szczególnie przydatne, gdy testujesz aplikację webową z wieloma zależnościami (np. żądania AJAX, zasoby statyczne, itd.),

## Nagrywanie testów
k6 udostępnia narzędzie har-to-k6, które konwertuje plik w formacie HAR do skryptu k6. Będziemy zatem potrzebować pliku HAR z zapisem ruchem jaki chcemy symulować. Możemy stworzyć go jedną z poniższych opcji:  

1. Dodatek Grafana k6 Browser Recorder
2. Narzędzia developerskie Przeglądarki np. Chrome DevTools 

Z dodatku Grafana k6 Browser Recorder możesz korzystać bez logowania do Grafana i zapisując plik lokalnie. Korzystanie z niego jest intuicyjne. Będąc na wybranej zakładce włączany nagrywanie i kolejne zapytania będą nagrane aż do zakończenia nagrania. Mamy również możliwość zatrzymania i wznowienia nagrania w wybranym momencie. Sam dodatek filtruje zapisany ruch z mniej ważnych nagłówków HTTP co poprawia czytelność później wygenerowanego skryptu.

Jeśli nie mamy możliwości zainstalowania dodatku możemy wykorzystać opcje DevTools i zakładki Sieć w przeglądarce. Daje ona możliwość wyeksportowania zapytań. Możemy je również odfiltrować przed zapisaniem korzystając z wbudowanych opcji przeglądarki.

## Konwertowanie pliku HAR do skryptu k6
Jeśli posiadasz plik HAR, który chciałbyś przekształcić na test skorzystaj z narzędzia `har-to-k6`. Możesz je zainstalować poleceniem

```bash
npm install -g har-to-k6
```

Kolejnym krokiem będzie wykorzystanie go to konwercji. Robimy to poleceniem poniżej

```
har-to-k6 sample.har -o sample.js
```

## Przekierowania w nagranym skrypcie

Część zapytań kończy się przekierowaniem: serwer odpowiada statusem `301`, `302` lub `303` i nagłówkiem `Location`, a przeglądarka automatycznie wysyła kolejne zapytanie na wskazany adres. Typowe przykłady to wejście na adres sklepu bez wersji językowej (przekierowanie np. na `/fr/`) albo wysłanie formularza logowania (przekierowanie na stronę konta).

Plik HAR zawiera każde zapytanie, które wysłała przeglądarka, a więc również te wykonane w wyniku przekierowania. `har-to-k6` zapisuje je w skrypcie jako osobne wywołania:

```javascript
// Skrypt po konwersji
response = http.get(`${BASE_URL}/`);    // serwer odpowiada 302 -> /fr/
response = http.get(`${BASE_URL}/fr/`); // zapytanie wykonane przez przeglądarkę po przekierowaniu
```

k6, podobnie jak przeglądarka, domyślnie samo podąża za przekierowaniami (do 10, opcja `maxRedirects`). Pierwsze wywołanie pobierze więc już stronę `/fr/`, a drugie pobierze ją ponownie. Taki skrypt wysyła więcej zapytań niż rzeczywisty użytkownik i zawyża obciążenie wybranych stron. Zapytania wynikające z przekierowań trzeba usunąć ze skryptu:

```javascript
// Skrypt po poprawce
response = http.get(`${BASE_URL}/`);    // k6 samo wykona przekierowanie na /fr/
```

Aby je znaleźć, sprawdź w pliku HAR lub w zakładce sieć przeglądarki, które zapytania zwróciły status `3xx`. Zapytanie wykonane bezpośrednio po nim na adres z nagłówka `Location` jest do usunięcia. Po poprawce zwróć uwagę na checki: po przekierowaniu `response.status` i `response.url` opisują już ostatnią odpowiedź, więc oczekiwany status to `200`, a nie `302`.

Więcej na ten temat przeczytasz pod linkiem https://grafana.com/docs/k6/latest/using-k6/test-authoring/create-tests-from-recordings
