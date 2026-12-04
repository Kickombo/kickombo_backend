#!/bin/sh
# Records CPU use (% of one core) of the API, k6 and Docker's VM every 5 seconds (plan 0012)
# Usage: load/watch-cpu.sh load/results/<run>-cpu.csv
out="${1:-load/results/cpu.csv}"
echo "time,api,k6,docker_vm,idle_total" > "$out"
while true; do
  api=$(ps -Ao %cpu,command | grep "build/server.js" | grep -v grep | awk '{s+=$1} END {print s+0}')
  k6=$(ps -Ao %cpu,comm | awk '$2 ~ /k6$/ {s+=$1} END {print s+0}')
  vm=$(ps -Ao %cpu,command | grep -iE "com.docker.(virtualization|hyperkit|krun)|Virtualization.VirtualMachine|vpnkit|qemu" | grep -v grep | awk '{s+=$1} END {print s+0}')
  idle=$(top -l 1 -n 0 | awk '/CPU usage/ {gsub("%","",$7); print $7}')
  echo "$(date +%H:%M:%S),$api,$k6,$vm,$idle" >> "$out"
  sleep 5
done
