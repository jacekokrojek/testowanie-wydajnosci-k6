// Test dla jednego poziomu obciążenia. Na końcu podsumowania k6 wypisuje wiersz CSV
// zakończony znacznikiem WYNIK:
//   VU,Average,Throughput,Error %,# Samples,WYNIK
//
// Uruchom kolejne kroki w PowerShell, dopisując wynik każdego z nich do jednego pliku:
//
// $url = 'http://<adres-sklepu>:8001/fr/'
// k6 run -e VUS=1 -e BASE_URL=$url 117-raport-schodkowy.js | Out-File -Append -Encoding utf8 wyniki.log
// for ($vu = 10; $vu -le 140; $vu += 10) { k6 run -e VUS=$vu -e BASE_URL=$url 117-raport-schodkowy.js | Out-File -Append -Encoding utf8 wyniki.log }
//
// Wiersze do arkusza wyciągniesz poleceniem:
// Select-String -Path wyniki.log -Pattern ',WYNIK$' | ForEach-Object { $_.Line }

import http from 'k6/http';
import { sleep } from 'k6';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.1.0/index.js';

const BASE_URL = __ENV.BASE_URL || 'http://18.156.71.225:8001';
const VUS = Number(__ENV.VUS || 1);

export const options = {
  vus: VUS,
  duration: __ENV.DURATION || '15s',
};

export default function () {
  http.get(BASE_URL);
  sleep(1);
}

export function handleSummary(data) {
  const m = data.metrics;
  const row = [
    VUS,                                          // VU
    m.http_req_duration.values.avg.toFixed(0),    // Average [ms]
    m.http_reqs.values.rate.toFixed(2),           // Throughput [żądania/s]
    (m.http_req_failed.values.rate * 100).toFixed(2), // Error %
    m.http_reqs.values.count,                     // # Samples
    'WYNIK',                                      // znacznik do wyszukania wiersza
  ].join(',');

  return {
    // Standardowe podsumowanie, a pod nim wiersz CSV ze znacznikiem.
    stdout: textSummary(data, { indent: ' ', enableColors: false }) + '\n\n' + 'VU,Average,Throughput,Error %,# Samples\n' + row + '\n',
  };
}
