#!/bin/sh
# Runs journeys against a fresh production server on the load database (plan 0012).
# Usage: load/run.sh <label> <processes> <journey> [journey...]   e.g. load/run.sh fix1 1 signin browse
label="$1"; procs="$2"; shift 2
cd "$(dirname "$0")/.." || exit 1
ulimit -n 65536
pkill -f "build/server.js"; sleep 2
docker compose exec -T db psql -U kickombo -d kickombo_load -tAc "delete from rate_limit_counters" > /dev/null
DATABASE_URL=postgresql://kickombo:kickombo@localhost:5432/kickombo_load LOAD_METRICS=true MEDIA_CLEANUP_IN_PROCESS=false \
  MATCH_SYNC_IN_PROCESS=false NODE_ENV=production WEB_CONCURRENCY="$procs" PASSWORD_HASH_THREADS="${HASH_THREADS:-}" \
  npm start > "load/results/$label-server.log" 2>&1 &
for i in $(seq 1 40); do curl -s -o /dev/null localhost:5500/ && break; sleep 1; done
sleep 3
for j in "$@"; do
  load/watch-cpu.sh "load/results/$label-$j-cpu.csv" > /dev/null 2>&1 &
  k6 run --quiet --out json="load/results/$label-$j.json" "load/k6/$j.js" > "load/results/$label-$j-k6.txt" 2>&1
  echo "$label $j k6 exit $?"
  pkill -f watch-cpu.sh; sleep 5
done
pkill -f "build/server.js"
