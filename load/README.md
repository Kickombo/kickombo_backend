# Load tests

Backend plan [0012](../docs/execution_plan/0012_load_testing.md). k6 scripts that act like real fans, ramped until the app slows and breaks.

## Set up once

1. `brew install k6`
2. Create and fill the load database (never the development one):
   ```sh
   docker compose exec -T db psql -U kickombo -d kickombo -c "create database kickombo_load"
   DATABASE_URL=postgresql://kickombo:kickombo@localhost:5432/kickombo_load npx prisma migrate deploy
   DATABASE_URL=postgresql://kickombo:kickombo@localhost:5432/kickombo_load npx prisma db seed
   HASH=$(node -e "require('bcryptjs').hash('load-test-only-Pass1', 12).then(h => process.stdout.write(h))")
   docker compose exec -T db psql -U kickombo -d kickombo_load -v hash="$HASH" -f - < load/data.sql
   ```

## Run

1. Allow many open connections in each terminal: `ulimit -n 65536`
2. Start the production build against the load database, with the load metrics on:
   `npm run build && DATABASE_URL=postgresql://kickombo:kickombo@localhost:5432/kickombo_load LOAD_METRICS=true MEDIA_CLEANUP_IN_PROCESS=false npm start`
3. In another terminal, record the database connections: `load/watch-db.sh load/results/<run>-db.csv`
4. Run a journey: `k6 run --out json=load/results/<run>.json load/k6/browse.js` (also `write.js`, `matchhub.js`, `signin.js`; `LEVELS=50,100` or `RATES=1,2` to change the steps)
5. Read the result per 30 seconds: `python3 load/analyze.py load/results/<run>.json`

Results stay in `load/results/` (not committed).
