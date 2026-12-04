#!/usr/bin/env python3
"""Turns a k6 JSON results file into a table per 30-second window (backend plan 0012).

Usage: python3 load/analyze.py load/results/<run>.json [window_seconds]
Shows, per window: active virtual users, requests per second, response times (p50/p95/p99, ms),
the share that failed, and live-delivery time for the Match Hub test. Marks SLOW and BROKEN (decision L2).
"""
import json
import re
import sys
from collections import defaultdict
from datetime import datetime


def pct(values, p):
    if not values:
        return None
    s = sorted(values)
    return s[min(len(s) - 1, int(round(p / 100 * (len(s) - 1))))]


def main(path, window=30):
    buckets = defaultdict(lambda: {"dur": [], "fail": 0, "reqs": 0, "vus": 0, "live": [], "ws_failed": 0})
    start = None
    with open(path) as f:
        for line in f:
            row = json.loads(line)
            if row.get("type") != "Point":
                continue
            data = row["data"]
            # k6 writes 1-9 digit fractions; older Python reads exactly 6
            stamp = re.sub(r"\.(\d+)", lambda m: "." + m.group(1)[:6].ljust(6, "0"), data["time"].replace("Z", "+00:00"))
            t = datetime.fromisoformat(stamp).timestamp()
            start = t if start is None else min(start, t)
            b = buckets[int(t // window)]
            metric, value, tags = row["metric"], data["value"], data.get("tags") or {}
            if tags.get("name") == "setup_login" or tags.get("scenario") == "setup":
                continue
            if metric == "http_req_duration":
                b["dur"].append(value)
                b["reqs"] += 1
            elif metric == "http_req_failed" and value:
                b["fail"] += 1
            elif metric == "vus":
                b["vus"] = max(b["vus"], int(value))
            elif metric == "live_delivery_ms":
                b["live"].append(value)
            elif metric == "live_connections_failed":
                b["ws_failed"] += int(value)
    print(f"{'min':>5} {'users':>6} {'req/s':>7} {'p50':>7} {'p95':>7} {'p99':>7} {'fail%':>6} {'live p95':>9} {'ws fail':>7}  state")
    for key in sorted(buckets):
        b = buckets[key]
        if not b["reqs"] and not b["live"] and not b["vus"]:
            continue
        p95 = pct(b["dur"], 95)
        fail = 100 * b["fail"] / b["reqs"] if b["reqs"] else 0
        live95 = pct(b["live"], 95)
        state = "BROKEN" if (fail > 1 or (p95 or 0) > 3000 or b["ws_failed"]) else "SLOW" if (p95 or 0) > 500 or (live95 or 0) > 2000 else ""
        fmt = lambda v: f"{v:7.0f}" if v is not None else f"{'-':>7}"
        print(f"{(key * window - start) / 60:5.1f} {b['vus']:6d} {b['reqs'] / window:7.1f} {fmt(pct(b['dur'], 50))} {fmt(p95)} {fmt(pct(b['dur'], 99))} {fail:6.1f} {fmt(live95):>9} {b['ws_failed']:7d}  {state}")


if __name__ == "__main__":
    main(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 30)
