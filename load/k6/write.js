// Journey 2: posting and reacting (plan 0012, L4). Each virtual user posts a kick, reacts to two,
// follows someone, then reads a while; a busier person than average, on purpose
import { sleep } from 'k6';
import exec from 'k6/execution';
import { gql, signInPool, slowAndBroken, steps, think } from './lib.js';

const levels = (__ENV.LEVELS || '25,50,100,200,300,400,600,800').split(',').map(Number);

export const options = {
  setupTimeout: '10m',
  scenarios: { write: { executor: 'ramping-vus', startVUs: 0, stages: steps(levels), gracefulRampDown: '10s', tags: { kind: 'write' } } },
  thresholds: slowAndBroken,
};

export function setup() {
  return { people: signInPool(Number(__ENV.POOL || 300)) };
}

export default function ({ people }) {
  writeOnce(people);
}

/** One round of posting and reacting; the mixed run reuses it */
export function writeOnce(people) {
  const me = people[(exec.vu.idInTest - 1) % people.length];
  const posted = gql(me.token, 'create_kick', `mutation($c: String!) { createKick(input: { content: $c }) { id } }`,
    { c: `Load test kick from @load${me.n} #loadtest ${exec.scenario.iterationInTest}` });
  sleep(think(2, 5));
  const feed = gql(me.token, 'feed_following', `query { feed(kind: FOLLOWING, first: 10) { items { kick { id } } } }`);
  const kicks = feed ? feed.feed.items.map((i) => i.kick.id) : [];
  for (const id of kicks.slice(0, 2)) {
    gql(me.token, 'react', `mutation($k: ID!) { react(kick_id: $k, type: AGREE) { id } }`, { k: id });
    sleep(think(1, 3));
  }
  const other = people[Math.floor(Math.random() * people.length)];
  if (other.id !== me.id) gql(me.token, 'follow', `mutation($u: ID!) { follow(user_id: $u) }`, { u: other.id });
  if (posted && Math.random() < 0.2) gql(me.token, 'delete_kick', `mutation($id: ID!) { deleteKick(id: $id) }`, { id: posted.createKick.id });
  sleep(think(5, 15));
}
