// The mixed run (plan 0012, L4): a matchday crowd. At each step, of the active people
// 70% browse, 15% post and react, and 15% sit in the live Match Hub; a few posters feed the live thread
import { browseOnce } from './browse.js';
import { writeOnce } from './write.js';
import { post as livePost, watch as liveWatch } from './matchhub.js';
import { gql, signInPool, slowAndBroken, steps } from './lib.js';

const totals = (__ENV.LEVELS || '100,250,500,750,1000,1500,2000').split(',').map(Number);
const share = (p) => steps(totals.map((t) => Math.max(1, Math.round(t * p))));

export const options = {
  setupTimeout: '10m',
  scenarios: {
    browse: { executor: 'ramping-vus', exec: 'browse', startVUs: 0, stages: share(0.7), gracefulRampDown: '10s', tags: { kind: 'read' } },
    write: { executor: 'ramping-vus', exec: 'write', startVUs: 0, stages: share(0.15), gracefulRampDown: '10s', tags: { kind: 'write' } },
    crowd: { executor: 'ramping-vus', exec: 'watch', startVUs: 0, stages: share(0.15), gracefulRampDown: '5s' },
    posters: { executor: 'constant-arrival-rate', exec: 'post', rate: 2, timeUnit: '1s', duration: `${totals.length * 90}s`, preAllocatedVUs: 10, tags: { kind: 'write' } },
  },
  thresholds: { ...slowAndBroken, live_delivery_ms: ['p(95)<2000'] },
};

export function setup() {
  const people = signInPool(Number(__ENV.POOL || 300));
  const live = gql(people[0].token, 'live_match', `query { matches(status: LIVE, first: 1) { items { id } } }`);
  return { people, match: live.matches.items[0].id };
}

export const browse = ({ people }) => browseOnce(people);
export const write = ({ people }) => writeOnce(people);
export const watch = (data) => liveWatch(data);
export const post = (data) => livePost(data);
