// Journey 1: browsing (plan 0012, L4). Each virtual user is one active person:
// opens For you, scrolls a page, opens a thread and a profile, checks notifications, reads a while, repeats
import { sleep } from 'k6';
import exec from 'k6/execution';
import { KICK_FIELDS, gql, signInPool, slowAndBroken, steps, think } from './lib.js';

const levels = (__ENV.LEVELS || '50,100,200,400,600,800,1000,1300,1600,2000').split(',').map(Number);

export const options = {
  setupTimeout: '10m',
  scenarios: { browse: { executor: 'ramping-vus', startVUs: 0, stages: steps(levels), gracefulRampDown: '10s', tags: { kind: 'read' } } },
  thresholds: slowAndBroken,
};

export function setup() {
  return { people: signInPool(Number(__ENV.POOL || 300)) };
}

export default function ({ people }) {
  browseOnce(people);
}

/** One round of browsing; the mixed run reuses it */
export function browseOnce(people) {
  const me = people[(exec.vu.idInTest - 1) % people.length];
  const feed = gql(me.token, 'feed_for_you', `query { feed(kind: FOR_YOU, first: 20) { items { id kick { ${KICK_FIELDS} } } next_cursor } }`);
  sleep(think(2, 5));
  const cursor = feed && feed.feed.next_cursor;
  if (cursor) gql(me.token, 'feed_next_page', `query($c: String) { feed(kind: FOR_YOU, first: 20, after: $c) { items { id kick { ${KICK_FIELDS} } } next_cursor } }`, { c: cursor });
  sleep(think(2, 5));
  const first = feed && feed.feed.items[0];
  if (first) {
    gql(me.token, 'thread', `query($id: ID!) { thread(id: $id, first: 20) { kick { ${KICK_FIELDS} } ancestors { id } replies { items { ${KICK_FIELDS} } next_cursor } } }`, { id: first.kick.id });
    sleep(think(2, 5));
    gql(me.token, 'profile', `query($u: String!) { profile(username: $u) { id username display_name followers_count following_count followed_by_viewer prediction_stats { credibility_score accuracy season_rank } } }`, { u: first.kick.author.username });
    gql(me.token, 'user_kicks', `query($id: ID!) { userKicks(user_id: $id, first: 20) { items { id kick { ${KICK_FIELDS} } } } }`, { id: first.kick.author.id });
  }
  gql(me.token, 'unread_count', `query { unreadNotificationCount }`);
  sleep(think(3, 8));
}
