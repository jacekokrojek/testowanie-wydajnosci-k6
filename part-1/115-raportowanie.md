
# Raportowanie wyników w k6

Wynik testu wydajności nie kończy się na komunikacie „test przeszedł". Zależnie od tego, kto i po co czyta wyniki, potrzebujemy czego innego: programista chce szybko zobaczyć, czy nie pogorszył czasów odpowiedzi, pipeline CI potrzebuje jednoznacznego „przeszedł / nie przeszedł", a zespół chce zobaczyć przebieg testu w czasie, najlepiej obok metryk serwera. k6 daje na to kilka poziomów raportowania. W tym rozdziale omawiamy podsumowanie na końcu testu, web dashboard z raportem HTML oraz zapis surowych danych do pliku. Progi, własne raporty (`handleSummary()`) i przesyłanie metryk do systemów monitoringu opisuje [druga część](197-raportowanie-progi-i-monitoring.md).

> Przykłady dotyczą k6 w wersji 2.x. W k6 2.0 usunięto flagę `--no-summary` oraz tryb podsumowania `legacy` – jeśli pracujesz na starszej wersji, część opcji może wyglądać inaczej.

## 1. Podsumowanie na końcu testu

Po zakończeniu testu k6 wypisuje w konsoli podsumowanie: wyniki progów (thresholds), wyniki `check`ów oraz zagregowane metryki. Jego wygląd kontrolujemy opcją `--summary-mode`:

- **compact** (domyślny) – najważniejsze wyniki w zwięzłej formie,
- **full** – to samo plus dodatkowe metryki oraz szczegółowe wyniki dla każdej grupy i scenariusza,
- **disabled** – bez podsumowania (zastępuje dawne `--no-summary`).

```bash
k6 run --summary-mode=full script.js
```

Dla metryk typu Trend (np. `http_req_duration`) możemy wybrać, jakie statystyki mają się pojawić, oraz jednostkę czasu:

```bash
k6 run --summary-trend-stats="avg,med,p(95),p(99),max" --summary-time-unit=ms script.js
```

To samo można zapisać w skrypcie, w obiekcie `options`:

```javascript
export const options = {
  summaryTrendStats: ['avg', 'med', 'p(95)', 'p(99)', 'max'],
  summaryTimeUnit: 'ms',
};
```

Warto zawsze dodać `med`, `p(95)` i `max`. Średnia potrafi ukryć problem: jeśli 5% żądań trwa 2 sekundy, a reszta 50 ms, średnia wygląda niewinnie, a `p(95)` i `max` od razu pokazują, że coś jest nie tak.

## 2. Web dashboard i raport HTML

k6 ma wbudowany dashboard, który pokazuje metryki testu **w czasie rzeczywistym** w przeglądarce, a na końcu potrafi zapisać samodzielny raport HTML do przesłania zespołowi. Włączamy go zmiennymi środowiskowymi:

```bash
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=html-report.html k6 run script.js
```

Dashboard jest dostępny domyślnie pod adresem `http://127.0.0.1:5665`. Zachowanie regulują zmienne:

- `K6_WEB_DASHBOARD` – włącza dashboard (domyślnie `false`),
- `K6_WEB_DASHBOARD_HOST` i `K6_WEB_DASHBOARD_PORT` – adres i port (domyślnie `localhost` i `5665`),
- `K6_WEB_DASHBOARD_PERIOD` – co ile odświeżać dane (domyślnie `10s`),
- `K6_WEB_DASHBOARD_OPEN` – otwiera dashboard w przeglądarce,
- `K6_WEB_DASHBOARD_EXPORT` – nazwa pliku, do którego na końcu testu zostanie zapisany raport HTML.

Raport zawiera wykresy tylko wtedy, gdy test trwa dłużej niż trzykrotność okresu agregacji (`K6_WEB_DASHBOARD_PERIOD`). Przy krótkich testach warto ten okres zmniejszyć.

To najszybszy sposób, żeby zobaczyć **przebieg testu w czasie**, np. piki czasu odpowiedzi, których nie widać w podsumowaniu końcowym.

## 3. Zapis surowych danych do pliku

Podsumowanie to wartości zagregowane. Gdy potrzebujemy każdego punktu pomiarowego (np. do własnej analizy), k6 może zapisywać metryki w trakcie testu do pliku JSON lub CSV:

```bash
k6 run --out json=wyniki.json script.js
k6 run --out csv=wyniki.csv script.js
```

Można użyć kilku wyjść naraz, np. `--out json=wyniki.json --out experimental-prometheus-rw`. Trzeba pamiętać, że przy długich testach z dużym obciążeniem takie pliki potrafią być bardzo duże. Przykładowa analiza z `jq` – liczba żądań w podziale na kody odpowiedzi:

```bash
jq -r 'select(.type=="Point" and .metric=="http_reqs") | .data.tags.status' wyniki.json | sort | uniq -c
```

## Linki

- Podsumowanie na końcu testu: [https://grafana.com/docs/k6/latest/results-output/end-of-test/](https://grafana.com/docs/k6/latest/results-output/end-of-test/)
- Web dashboard: [https://grafana.com/docs/k6/latest/results-output/web-dashboard/](https://grafana.com/docs/k6/latest/results-output/web-dashboard/)
