# Formation Board

_2026-11-29._ Scope: feature 8 of [mvp-implementation-guide.md](../mvp-implementation-guide.md) ("Formation board", and "Analysis tools: vision"). Design: the concept's analysis kick (horizontal pitch on `#0E3B27`, white lines, numbered player dots attacking left to right, the keeper in amber, a caption on the pitch such as "In possession · 2-3-5", a "Formation board" footer) and the composer's "Formation board" tool.

**Done when** (from the guide): a fan can build, post and view a formation on mobile and web, and invalid boards are rejected by the server.

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| F1 | Shapes | The seven presets (4-4-2, 4-3-3, 4-2-3-1, 4-1-4-1, 3-5-2, 3-4-3, 5-3-2), kept in settings so more can be added from the admin portal. Dragging players doesn't rename the shape | Decided by Possible 2026-11-29 |
| F2 | Text | Optional: the board alone is a post (like a shared prediction). Hashtags and mentions work as in any kick | Decided by Possible 2026-11-29 |
| F3 | Player labels | Each player can have a name (up to 20 characters) and a shirt number (1-99), both optional; two players can't share a number | Decided by Possible 2026-11-29 |
| F4 | Team | Optional. When picked, the dots take the club's colour and the club shows under the board; without one, white dots as in the concept. The keeper is always amber | Decided by Possible 2026-11-29 |
| F5 | Caption | An optional short caption on the pitch (up to 40 characters), as in the concept's "In possession · 2-3-5" | Decided by Possible 2026-11-29 |
| F6 | After posting | A board can't be edited (no kick editing in the MVP): delete and repost. A board can be tagged to a match; replies and quotes stay text and media | Decided by Possible 2026-11-29 |
| F7 | Player positions | Detailed positions as analysts write them (GK, LB, CB, RB, LWB, RWB, DM, CM, LM, RM, AM, LW, RW, ST, CF); each preset starts with sensible ones (4-3-3: LB CB CB RB, CM CM CM, LW ST RW). Met while building: the seeded Arsenal board already used them | Decided by Possible 2026-11-29 |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Backend | `analysis` module: the formation board (version 1) and its rules, presets in settings; `postFormation` posts an ANALYSIS kick with its board, rejecting invalid boards | Done, tested (every rule, nothing saved on a refusal, presets from settings skip shapes that don't add up) |
| 2 | 1 | Reading: `Kick.board` on every kick (batched), `formationPresets` with each shape's starting positions so web and mobile draw the same | Done, tested; checked the seeded Arsenal board through the API |
| 3 | 1 | Frontend guide 0009 | Done |
| 4 | 2 Frontend | The board on analysis kicks (feed, thread, profile Analysis tab), per the concept | Done; checked in the browser (the seeded Arsenal board and a new one, in the feed and the profile Analysis tab) |
| 5 | 2 | Building one: the composer's Formation board tool, shape picker, drag players, label a player, pick a team, caption, post | Done; checked in the browser on web and phone widths (pick a shape, drag, name and number, duplicate number warning, club, caption, post). Found and fixed on the way: dialog headers let content show above them when scrolled (also in Edit profile) |
