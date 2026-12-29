#!/bin/sh
# Records the load database's connections every 5 seconds while a test runs (plan 0012).
# Usage: load/watch-db.sh results/<run>-db.csv   (stop with Ctrl-C)
out="${1:-load/results/db.csv}"
mkdir -p "$(dirname "$out")"
echo "time,active,idle,idle_in_tx,waiting_on_lock,total" > "$out"
while true; do
  row=$(docker compose exec -T db psql -U kickombo -d kickombo_load -tA -F, -c "
    SELECT to_char(now(), 'HH24:MI:SS'),
      count(*) FILTER (WHERE state = 'active'), count(*) FILTER (WHERE state = 'idle'),
      count(*) FILTER (WHERE state = 'idle in transaction'), count(*) FILTER (WHERE wait_event_type = 'Lock'), count(*)
    FROM pg_stat_activity WHERE datname = 'kickombo_load' AND pid <> pg_backend_pid()")
  echo "$row" >> "$out"
  sleep 5
done
