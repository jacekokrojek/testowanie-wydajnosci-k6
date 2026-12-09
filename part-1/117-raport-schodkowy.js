// Test dla jednego poziomu obciążenia. Uruchamiaj go kolejno dla rosnącej liczby VU:
//   k6 run -e VUS=1  -e BASE_URL=http://<adres-sklepu>:8001/fr/ 117-raport-schodkowy.js
//   k6 run -e VUS=5  -e BASE_URL=http://<adres-sklepu>:8001/fr/ 117-raport-schodkowy.js
//   ...
// Każde uruchomienie wypisuje i zapisuje do pliku wyniki-<VUS>vu.csv jeden wiersz do arkusza.

import http from 'k6/http';
import { sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080/';
const VUS = Number(__ENV.VUS || 1);

export const options = {
  vus: VUS,
  duration: __ENV.DURATION || '60s',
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
  ].join(',') + '\n';

  return {
    stdout: 'VU,Average,Throughput,Error %,# Samples\n' + row,
    [`wyniki-${VUS}vu.csv`]: row,
  };
}
