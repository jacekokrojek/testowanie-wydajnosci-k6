
# Raportowanie wyników w k6 – progi, własne raporty i monitoring

W [pierwszej części](115-raportowanie.md) omówiliśmy podsumowanie na końcu testu, web dashboard z raportem HTML oraz zapis surowych danych do pliku. Ta część pokazuje, jak zamienić wynik testu w jednoznaczną decyzję „przeszedł / nie przeszedł”, jak przygotować własny raport oraz jak oglądać wyniki obok metryk serwera.

> Przykłady dotyczą k6 w wersji 2.x. W k6 2.0 usunięto flagę `--no-summary` oraz tryb podsumowania `legacy` – jeśli pracujesz na starszej wersji, część opcji może wyglądać inaczej.

## 1. Progi (thresholds) – raport „przeszedł / nie przeszedł"

Progi zamieniają wynik testu w jednoznaczną decyzję. Definiujemy je w `options` jako warunki na metrykach:

```javascript
export const options = {
  thresholds: {
    http_req_duration: ['p(95)<800', 'max<2000'],
    checks: ['rate>0.99'],
  },
};
```

Jeśli którykolwiek próg nie zostanie spełniony, k6 oznacza go w podsumowaniu jako niezaliczony i kończy działanie z **niezerowym kodem wyjścia (99)**. Dzięki temu pipeline CI może zatrzymać wdrożenie bez parsowania jakichkolwiek raportów.

Test można też przerwać od razu, gdy próg zostanie przekroczony, zamiast czekać do końca:

```javascript
thresholds: {
  http_req_duration: [{ threshold: 'p(95)<800', abortOnFail: true, delayAbortEval: '10s' }],
},
```

`delayAbortEval` daje testowi czas na „rozgrzanie się", zanim k6 zacznie oceniać próg – bez tego pierwsze, wolniejsze żądania mogłyby przerwać test zbyt wcześnie.

## 2. Własne metryki – czas operacji biznesowej

Wbudowane metryki opisują pojedyncze żądania. Często interesuje nas jednak czas całej operacji, np. przejścia do zamówienia, które wymaga kilku żądań. Metryka `group_duration` mierzy czas całej grupy, ale wlicza do niego pauzy (`sleep`), czyli czas namysłu użytkownika. Aby zmierzyć sam czas pracy serwera, tworzymy własną metrykę i dodajemy do niej sumę czasów wybranych żądań:

```javascript
import http from 'k6/http';
import { sleep } from 'k6';
import { Trend } from 'k6/metrics';

const shop = __ENV.BASE_URL;

// Drugi argument (true) oznacza, że wartości są czasem –
// podsumowanie pokaże je w ms/s, a nie jako zwykłe liczby.
const checkoutTime = new Trend('checkout_server_time', true);

export default function () {
  const cart = http.get(`${shop}/index.php?controller=cart&action=show`);
  sleep(3);
  const order = http.get(`${shop}/index.php?controller=order`);

  // Suma czasów obu żądań, bez 3 sekund pauzy pomiędzy nimi.
  checkoutTime.add(cart.timings.duration + order.timings.duration);
}
```

Nowa metryka pojawi się w podsumowaniu obok wbudowanych, z tymi samymi statystykami (`avg`, `med`, `p(95)` itd.). Można też ustawić dla niej próg, tak jak dla metryk wbudowanych:

```javascript
export const options = {
  thresholds: {
    checkout_server_time: ['p(95)<1500'],
  },
};
```

Kilka uwag:

- `timings.duration` to czas od wysłania żądania do odebrania całej odpowiedzi, bez czasu nawiązania połączenia (DNS, TCP, TLS). Jest to ta sama wartość, która trafia do `http_req_duration`.
- Jeśli k6 automatycznie podąża za przekierowaniami, `timings` dotyczy tylko ostatniego żądania. Czas przekierowań trzeba wtedy doliczyć osobno albo wyłączyć ich automatyczną obsługę.
- Dodawaj wartość tylko wtedy, gdy wszystkie żądania się udały, w przeciwnym razie szybkie odpowiedzi z błędem zaniżą wynik, np. `if (cart.status === 200 && order.status === 200) { ... }`.
- Oprócz `Trend` k6 udostępnia metryki `Counter` (suma, np. liczba złożonych zamówień), `Rate` (udział, np. odsetek pustych wyników wyszukiwania) i `Gauge` (ostatnia wartość).

## 3. Własny raport: `handleSummary()`

Jeśli domyślne podsumowanie nie wystarcza, możemy wyeksportować funkcję `handleSummary()`. k6 wywoła ją na końcu testu i przekaże jej obiekt ze wszystkimi wynikami. Funkcja zwraca mapę „nazwa pliku → zawartość", co pozwala zapisać raport w dowolnym formacie (JSON, HTML, JUnit XML dla CI), a klucz `stdout` oznacza standardowe wyjście.

```javascript
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.2/index.js';

export function handleSummary(data) {
  return {
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
    'summary.json': JSON.stringify(data, null, 2),
  };
}
```

Uwaga: gdy eksportujesz `handleSummary()`, k6 **nie wypisuje już domyślnego podsumowania**. Dlatego w przykładzie wyżej ręcznie odtwarzamy je przez `textSummary` i przekazujemy do `stdout`.

Ta sama biblioteka pozwala wygenerować raport w formacie JUnit, który rozumie większość narzędzi CI:

```javascript
import { jUnit } from 'https://jslib.k6.io/k6-summary/0.0.2/index.js';

export function handleSummary(data) {
  return { 'junit.xml': jUnit(data) };
}
```

## 4. Strumieniowanie metryk do zewnętrznych systemów

k6 potrafi wysyłać metryki w czasie rzeczywistym do systemów monitoringu, dzięki czemu wyniki testu można oglądać obok metryk aplikacji i infrastruktury. Wśród obsługiwanych miejsc docelowych są m.in. Grafana Cloud k6, Prometheus (remote write), OpenTelemetry, InfluxDB, TimescaleDB, Elasticsearch, Datadog, New Relic, Dynatrace, Amazon CloudWatch, Apache Kafka, StatsD i Netdata. Część z nich wymaga rozszerzenia k6.

W naszym środowisku szkoleniowym używamy **Prometheusa** (ma włączony odbiornik remote write), a wyniki oglądamy w Grafanie:

```bash
K6_PROMETHEUS_RW_SERVER_URL="http://<host>:9090/api/v1/write"
K6_PROMETHEUS_RW_TREND_STATS="min,avg,p(95),p(99),max" 
k6 run -o experimental-prometheus-rw --tag testid=<nazwa-przebiegu> script.js
```

Co warto wiedzieć:

- Metryki dostają prefiks `k6_`, a metryki typu Trend są zamieniane na kilka osobnych szeregów, po jednym na statystykę wskazaną w `K6_PROMETHEUS_RW_TREND_STATS`, np. `k6_http_req_duration_avg`, `k6_http_req_duration_p95`, `k6_http_req_duration_max`. Czasy są przeliczane na **sekundy**.
- k6 wysyła już **zagregowane** statystyki, osobno dla każdego zestawu tagów. Jeśli w adresie jest losowy parametr (np. `?id=sample-app-<losowa liczba>`), domyślny tag `url` tworzy osobny szereg dla każdego adresu. Ustaw stały tag `name` (`http.get(url, { tags: { name: 'keycloak-logo' } })`) i wyłącz systemowy tag `url`, żeby uniknąć setek szeregów.
- Prometheus musi być osiągalny z komputera, na którym działa k6.
- Nazwa wyjścia (`experimental-prometheus-rw`) pochodzi z dokumentacji – w nowszych wersjach k6 sprawdź `k6 run --help`.

Na dashboardzie „Nginx / Keycloak (PromQL)” panel „k6 (klient)” pokazuje wtedy czas widziany przez klienta, a obok są panele z nginx i Keycloaka. Dzięki temu widać, **gdzie w łańcuchu klient → nginx → Keycloak powstaje opóźnienie**.

## Który sposób wybrać?

| Sposób | Kiedy | Zalety | Ograniczenia |
|---|---|---|---|
| Podsumowanie w konsoli | Szybkie uruchomienie lokalne | Zero konfiguracji | Tylko wartości zagregowane |
| Progi (thresholds) | CI, testy regresji | Jednoznaczny wynik i kod wyjścia | Trzeba znać sensowne wartości progów |
| `handleSummary()` | Raporty dla CI, własny format | Pełna kontrola nad formatem | Trzeba napisać kod |
| Web dashboard / raport HTML | Analiza przebiegu w czasie, raport do wysłania | Wbudowany, wykresy | Raport HTML wymaga odpowiednio długiego testu |
| JSON / CSV | Własna analiza każdego punktu | Pełne dane | Duże pliki |
| Prometheus + Grafana | Korelacja z metrykami serwera | Wyniki obok metryk aplikacji, historia | Wymaga infrastruktury i uwagi na tagi |

## Jak pokazać duże różnice w czasach odpowiedzi

Gdy w środowisku pojawiają się opóźnienia i piki (np. wstrzyknięte przez Toxiproxy), dobrze jest połączyć kilka z powyższych sposobów:

1. W podsumowaniu ustaw `summaryTrendStats` na `med`, `p(95)`, `p(99)`, `max` – rozjazd między `med` a `max` od razu pokazuje pik.
2. Dodaj próg na `max` (np. `max<2000`), żeby test wyraźnie „zaświecił się na czerwono".
3. Włącz web dashboard, żeby zobaczyć piki na osi czasu.
4. Wyślij metryki do Prometheusa i porównaj je w Grafanie z czasami z nginx i Keycloaka.
5. Wolne żądania możesz oznaczyć w skrypcie i odszukać po parametrze w Loki (zob. rozdział o Loki):

```javascript
const id = `sample-app-${Math.floor(Math.random() * 1000)}`;
const res = http.get(`https://<host>/resources/<hash>/login/keycloak.v2/img/keycloak-logo-text.svg?id=${id}`);
if (res.timings.duration > 1000) {
  console.warn(`SLOW ${Math.round(res.timings.duration)}ms id=${id}`);
}
```

## Linki

- Własne podsumowanie (`handleSummary`): [https://grafana.com/docs/k6/latest/results-output/end-of-test/custom-summary/](https://grafana.com/docs/k6/latest/results-output/end-of-test/custom-summary/)
- Wyniki w czasie rzeczywistym: [https://grafana.com/docs/k6/latest/results-output/real-time/](https://grafana.com/docs/k6/latest/results-output/real-time/)
- Prometheus remote write: [https://grafana.com/docs/k6/latest/results-output/real-time/prometheus-remote-write/](https://grafana.com/docs/k6/latest/results-output/real-time/prometheus-remote-write/)
- Progi (thresholds): [https://grafana.com/docs/k6/latest/using-k6/thresholds/](https://grafana.com/docs/k6/latest/using-k6/thresholds/)
- Własne metryki: [https://grafana.com/docs/k6/latest/using-k6/metrics/create-custom-metrics/](https://grafana.com/docs/k6/latest/using-k6/metrics/create-custom-metrics/)
