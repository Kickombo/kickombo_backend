// Shared helpers for the Kickombo load tests (backend plan 0012)
import http from 'k6/http';
import { check } from 'k6';

export const API = __ENV.API_URL || 'http://localhost:5500';
export const WS = API.replace(/^http/, 'ws') + '/api/graphql';
export const PASSWORD = 'load-test-only-Pass1';
const PEOPLE = 20000;

// What the app's kick cards ask for, so the server does the same work as for a real fan
export const KICK_FIELDS = `id type content created_at counts { replies rekicks quotes reactions } reactions { like agree disagree hot_take }
  heat view_count author { id username display_name avatar_url is_verified credibility_score } viewer { reaction rekicked }
  media { id url } prediction { id outcome } board { formation }`;

/** Signs in `count` load users once, before the test (k6 setup); each virtual user then reuses one */
export function signInPool(count) {
  const tokens = [];
  for (let i = 1; i <= count; i++) {
    const n = 1 + ((i * 7919) % PEOPLE);
    const res = http.post(`${API}/api/auth/login`, JSON.stringify({ email: `load${n}@load.kickombo.test`, password: PASSWORD }), {
      headers: { 'Content-Type': 'application/json' }, tags: { name: 'setup_login' },
    });
    if (res.status === 200) tokens.push({ token: res.json('data.access_token'), id: res.json('data.user.id'), n });
  }
  if (!tokens.length) throw new Error('No load user could sign in: is the API running against kickombo_load?');
  return tokens;
}

/** A GraphQL request, tagged by operation so each shows separately in the results */
export function gql(token, name, query, variables = {}) {
  const res = http.post(`${API}/api/graphql`, JSON.stringify({ query, variables }), {
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, tags: { name },
  });
  const ok = check(res, { [`${name} ok`]: (r) => r.status === 200 && !r.json('errors') });
  return ok ? res.json('data') : null;
}

/** Thinking time between actions, like a person reading */
export const think = (min, max) => min + Math.random() * (max - min);

/** Steps of active people, each held for `hold`, ramped up in `ramp` (to find where it slows and breaks) */
export function steps(levels, ramp = __ENV.RAMP || '30s', hold = __ENV.HOLD || '1m') {
  return levels.flatMap((target) => [{ duration: ramp, target }, { duration: hold, target }]);
}

// Slow and broken, as decided (L2). The test keeps going past them, to find the breaking point
export const slowAndBroken = {
  'http_req_failed': [{ threshold: 'rate<0.01' }],
  'http_req_duration{kind:read}': ['p(95)<500'],
  'http_req_duration{kind:write}': ['p(95)<1000'],
};
