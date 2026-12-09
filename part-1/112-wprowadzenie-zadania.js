import http from 'k6/http';
import { sleep, check } from 'k6';
import { Trend } from 'k6/metrics';

const myTrend = new Trend('custom_response_time');

export const options = {
  vus: 1,
  duration: '120s',
  insecureSkipTLSVerify: true,
  summaryTrendStats: ['avg', 'min', 'max', 'p(90)', 'p(95)', 'p(99)', 'p(80)'],
};

export default function () {
  const res = http.get('https://52.59.132.57:8001/img/logo.png');
  check(res, { 'status is 200': (r) => r.status === 200 });
  myTrend.add(res.timings.duration);
  sleep(5);
}
