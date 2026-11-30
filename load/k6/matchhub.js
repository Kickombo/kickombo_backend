// Journey 3: a Match Hub crowd (plan 0012, L4). Each virtual user keeps one live connection open to the
// live match's thread; a few posters add kicks to it every second. Measures how many connections it holds
// and how long a new kick takes to reach everyone (delivery time)
import { WebSocket } from 'k6/websockets';
import { Counter, Trend } from 'k6/metrics';
import exec from 'k6/execution';
import { WS, gql, signInPool, steps } from './lib.js';

const levels = (__ENV.LEVELS || '200,500,1000,2000,3000,4000,5000').split(',').map(Number);
const delivery = new Trend('live_delivery_ms', true);
const received = new Counter('live_kicks_received');
const failed = new Counter('live_connections_failed');
const acked = new Counter('live_connections_ready');

export const options = {
  setupTimeout: '10m',
  scenarios: {
    crowd: { executor: 'ramping-vus', exec: 'watch', startVUs: 0, stages: steps(levels), gracefulRampDown: '5s' },
    posters: { executor: 'constant-arrival-rate', exec: 'post', rate: 2, timeUnit: '1s', duration: `${levels.length * 90}s`, preAllocatedVUs: 10, tags: { kind: 'write' } },
  },
  thresholds: { live_delivery_ms: ['p(95)<2000'], live_connections_failed: ['count<1'] },
};

export function setup() {
  const people = signInPool(Number(__ENV.POOL || 300));
  const live = gql(people[0].token, 'live_match', `query { matches(status: LIVE, first: 1) { items { id } } }`);
  const match = live && live.matches.items[0];
  if (!match) throw new Error('No live match in kickombo_load: run the seed again');
  return { people, match: match.id };
}

/** One fan in the Match Hub: connect, subscribe to the live thread, stay until the test ends */
export function watch({ people, match }) {
  const me = people[(exec.vu.idInTest - 1) % people.length];
  const ws = new WebSocket(WS, 'graphql-transport-ws');
  ws.onopen = () => ws.send(JSON.stringify({ type: 'connection_init', payload: { authorization: `Bearer ${me.token}` } }));
  ws.onerror = () => failed.add(1);
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.type === 'connection_ack') {
      acked.add(1);
      ws.send(JSON.stringify({ id: '1', type: 'subscribe', payload: {
        query: 'subscription($m: ID!) { liveThreadKick(match_id: $m) { id content } }', variables: { m: match } } }));
    } else if (msg.type === 'next') {
      const sent = Number((msg.payload.data.liveThreadKick.content.match(/^LT:(\d+)/) || [])[1]);
      if (sent) delivery.add(Date.now() - sent);
      received.add(1);
    } else if (msg.type === 'ping') {
      ws.send(JSON.stringify({ type: 'pong' }));
    }
  };
  // Stays connected for the rest of the test; ramping down closes it
  setTimeout(() => ws.close(), 60 * 60 * 1000);
}

/** The posters: a new kick in the live thread, stamped with when it was sent */
export function post({ people, match }) {
  const me = people[exec.vu.idInTest % 10];
  gql(me.token, 'live_post', `mutation($c: String!, $m: ID!) { createKick(input: { content: $c, match_id: $m }) { id } }`,
    { c: `LT:${Date.now()} live from the stands`, m: match });
}
