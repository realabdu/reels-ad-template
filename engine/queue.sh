#!/usr/bin/env bash
# A job queue for a batch: the long jobs (footage run, cut-out, render) one after another, surviving the agent session that started them.
#
#   systemd-run --user --unit=ads-queue-a --collect engine/queue.sh a      start queue "a" (a second one, "b", may run beside it: never more than two)
#   echo 'node ad.mjs footage my-ad cutout && node ad.mjs render my-ad looks --workers 2' >> work/queue/a.txt     add a job: one shell line, run from the repo root
#   until grep -q 'render my-ad' work/queue/done.txt; do sleep 20; done     wait for it (run this in the background, not as a blocking call)
#   systemctl --user stop ads-queue-a                                       when the batch is done
#
# work/queue/done.txt gets one line per finished job ("a exit 0: <the line>"), work/queue/log.txt the start and end times, and
# work/queue/<name>-<n>.log what the job printed. Join the steps of one film with && so a failed step stops the ones after it.
[ -n "$1" ] || { echo "usage: engine/queue.sh <name>"; exit 1; }
cd "$(dirname "$0")/.." && mkdir -p work/queue && Q=work/queue/$1.txt && touch "$Q" || exit 1
n=0
while true; do
  line=$(head -1 "$Q")
  if [ -z "$line" ]; then sleep 10; continue; fi
  sed -i 1d "$Q"; n=$((n + 1))
  echo "$(date +%H:%M) $1 start: $line" >> work/queue/log.txt
  bash -c "$line" > "work/queue/$1-$n.log" 2>&1; rc=$?
  echo "$(date +%H:%M) $1 exit $rc: $line" >> work/queue/log.txt
  echo "$1 exit $rc: $line" >> work/queue/done.txt
done
