// Journey 4: a sign-in rush at kick-off (plan 0012, L4). Sign-ins per second rise in steps; each uses a
// different load user. Password checks are deliberately slow (production cost), so this finds that limit
import exec from 'k6/execution';
import http from 'k6/http';
import { check } from 'k6';
import { API, PASSWORD } from './lib.js';

const rates = (__ENV.RATES || '1,2,4,6,8,12,16').split(',').map(Number);

export const options = {
  scenarios: {
    rush: {
      executor: 'ramping-arrival-rate', startRate: 0, timeUnit: '1s', preAllocatedVUs: 50, maxVUs: 400,
      stages: rates.flatMap((r) => [{ duration: '20s', target: r }, { duration: '1m', target: r }]),
      tags: { kind: 'write' },
    },
  },
  thresholds: { http_req_failed: ['rate<0.01'], 'http_req_duration{name:login}': ['p(95)<1000'] },
};

export default function () {
  const n = 1 + (exec.scenario.iterationInTest % 20000);
  const res = http.post(`${API}/api/auth/login`, JSON.stringify({ email: `load${n}@load.kickombo.test`, password: PASSWORD }), {
    headers: { 'Content-Type': 'application/json' }, tags: { name: 'login' },
  });
  check(res, { 'signed in': (r) => r.status === 200 });
}
