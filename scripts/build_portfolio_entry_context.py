#!/usr/bin/env python3
"""Keep same-date Cboe VIX/VIX3M closes for reproducible portfolio entry context.

The saved artifact is the default cache; only --refresh accesses the network.
Failed refreshes leave the last valid artifact, including its dates, untouched.
Cboe sometimes corrects closes a few sessions after publishing them. A small, recent
correction is taken and logged in "revisions"; anything larger or older is refused
until someone checks the source and passes --accept-revisions.
These are modern historical exports, not proof of original daily publication.
"""
import argparse
import csv
import hashlib
import io
import json
import math
import re
import sys
from datetime import date, datetime, timezone
from http.client import HTTPException
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from data_status import atomic_text

DEFAULT_OUTPUT = ROOT / "data/portfolio/entry-context.json"
URLS = {symbol: f"https://cdn.cboe.com/api/global/us_indices/daily_prices/{symbol}_History.csv"
        for symbol in ("VIX", "VIX3M")}
MAX_BYTES = 8 * 1024 * 1024
# Between 2026-12-05 and 12-08 Cboe corrected the VIX closes of 11-27 to 12-02 by at most 0.93%, all
# within the last six saved sessions. FRED shows the corrected closes too.
REVISION_SESSIONS = 10
REVISION_LIMIT = 0.02


def iso_day(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        raise ValueError("expected an ISO calendar date")
    return date.fromisoformat(value)


def positive(value):
    return type(value) in (int, float) and math.isfinite(value) and value > 0


def retrieval_time(value):
    """Keep a day-only historical receipt honest instead of inventing an hour."""
    if isinstance(value, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return iso_day(value), "day"
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z", value):
        raise ValueError("retrievedAt must be an actual UTC timestamp or a documented ISO day")
    parsed = datetime.strptime(value, "%Y-%m-%dT%H:%M:%SZ")
    return parsed.date(), "second"


def official_url(value, symbol):
    if not isinstance(value, str):
        raise ValueError("missing official CSV URL")
    u = urlsplit(value)
    if (u.scheme != "https" or u.hostname not in ("cdn.cboe.com", "cdn-api.cboe.com")
            or u.port not in (None, 443) or u.username or u.password or u.query or u.fragment
            or u.path != f"/api/global/us_indices/daily_prices/{symbol}_History.csv"):
        raise ValueError(f"unexpected {symbol} source URL")


def parse_csv(body, symbol):
    if not isinstance(body, bytes) or not body or len(body) > MAX_BYTES:
        raise ValueError(f"{symbol}: empty or oversized CSV")
    reader = csv.DictReader(io.StringIO(body.decode("utf-8-sig")))
    headers = reader.fieldnames or []
    if len(headers) != len(set(headers)) or not {"DATE", "CLOSE"}.issubset(headers):
        raise ValueError(f"{symbol}: missing or duplicate DATE/CLOSE columns")
    values, previous = {}, ""
    for row in reader:
        if None in row or any(value is None for value in row.values()):
            raise ValueError(f"{symbol}: malformed CSV row")
        text = row["DATE"].strip()
        if not re.fullmatch(r"\d{1,2}/\d{1,2}/\d{4}", text):
            raise ValueError(f"{symbol}: invalid observation date")
        day = datetime.strptime(text, "%m/%d/%Y").date().isoformat()
        value = float(row["CLOSE"])
        if day <= previous or not positive(value):
            raise ValueError(f"{symbol}: dates must increase uniquely and closes must be finite positive numbers")
        values[day] = value
        previous = day
    if len(values) < 2:
        raise ValueError(f"{symbol}: fewer than two valid observations")
    return values


def snapshot(symbol, body, retrieved_at, actual_url=None, last_modified=None):
    observed, precision = retrieval_time(retrieved_at)
    if actual_url is not None:
        official_url(actual_url, symbol)
    values = parse_csv(body, symbol)
    first, last = min(values), max(values)
    if iso_day(last) > observed:
        raise ValueError(f"{symbol}: observation is after the retrieval date")
    meta = {"url": URLS[symbol], "retrievedAt": retrieved_at,
            "retrievedAtPrecision": precision, "sha256": hashlib.sha256(body).hexdigest(),
            "bytes": len(body), "observations": len(values), "first": first, "asOf": last}
    if actual_url is not None:
        meta["actualUrl"] = actual_url
    if last_modified:
        meta["lastModified"] = last_modified
    return values, meta


def fetch(symbol):
    request = Request(URLS[symbol], headers={"User-Agent": "Changheng research data collector/1.0",
                                             "Accept": "text/csv,text/plain;q=0.9,*/*;q=0.1"})
    with urlopen(request, timeout=30) as response:
        body = response.read(MAX_BYTES + 1)
        retrieved = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        return snapshot(symbol, body, retrieved, response.geturl(), response.headers.get("Last-Modified"))


def validate_document(doc):
    if not isinstance(doc, dict) or type(doc.get("schemaVersion")) is not int or doc["schemaVersion"] != 1:
        raise ValueError("unsupported entry-context schema")
    if doc.get("status") != "available" or not isinstance(doc.get("sources"), dict) or set(doc["sources"]) != set(URLS):
        raise ValueError("expected available paired VIX/VIX3M sources")
    rows = doc.get("series")
    if not isinstance(rows, list) or len(rows) < 2:
        raise ValueError("paired history requires at least two observations")
    previous = ""
    for row in rows:
        if not isinstance(row, list) or len(row) != 3:
            raise ValueError("expected [date,VIX close,VIX3M close]")
        iso_day(row[0])
        if row[0] <= previous or not all(positive(v) for v in row[1:]):
            raise ValueError("paired dates must be unique, increasing; closes finite and positive")
        previous = row[0]
    if doc.get("first") != rows[0][0] or doc.get("asOf") != rows[-1][0]:
        raise ValueError("paired history dates disagree with metadata")
    for symbol, source in doc["sources"].items():
        if not isinstance(source, dict) or source.get("url") != URLS[symbol]:
            raise ValueError(f"{symbol}: wrong canonical source")
        if "actualUrl" in source:
            official_url(source["actualUrl"], symbol)
        observed, precision = retrieval_time(source.get("retrievedAt"))
        if source.get("retrievedAtPrecision") != precision:
            raise ValueError(f"{symbol}: retrieval timestamp precision disagrees")
        if not isinstance(source.get("sha256"), str) or not re.fullmatch(r"[0-9a-f]{64}", source["sha256"]):
            raise ValueError(f"{symbol}: invalid source SHA-256")
        if (type(source.get("observations")) is not int or source["observations"] < len(rows)
                or type(source.get("bytes")) is not int or not 0 < source["bytes"] <= MAX_BYTES):
            raise ValueError(f"{symbol}: invalid source size/count")
        if not iso_day(source["first"]) <= iso_day(doc["first"]) <= iso_day(doc["asOf"]) <= iso_day(source["asOf"]) <= observed:
            raise ValueError(f"{symbol}: source date range does not contain the paired observations")
    validate_revisions(doc)
    return doc


def validate_revisions(doc):
    """Every logged correction must lead to the close that is published now."""
    log = doc.get("revisions", [])
    if not isinstance(log, list):
        raise ValueError("revisions must be a list")
    rows, latest = {row[0]: row[1:] for row in doc["series"]}, {}
    for item in log:
        if (not isinstance(item, dict) or item.get("symbol") not in URLS or item.get("date") not in rows
                or not positive(item.get("replaced")) or not positive(item.get("close"))
                or item["replaced"] == item["close"]):
            raise ValueError("invalid revision record")
        retrieval_time(item.get("replacedRetrievedAt"))
        retrieval_time(item.get("retrievedAt"))
        key = item["date"], item["symbol"]
        if key in latest and latest[key] != item["replaced"]:
            raise ValueError(f"{item['symbol']}: broken revision chain on {item['date']}")
        latest[key] = item["close"]
    for (day, symbol), close in latest.items():
        if rows[day][list(URLS).index(symbol)] != close:
            raise ValueError(f"{symbol}: last revision on {day} disagrees with the published close")


def pair_snapshots(snapshots):
    if set(snapshots) != set(URLS):
        raise ValueError("both independent Cboe closes are required")
    a, b = (snapshots[symbol][0] for symbol in URLS)
    dates = sorted(a.keys() & b.keys())
    if len(dates) < 2:
        raise ValueError("fewer than two same-date pairs; dates cannot be carried or substituted")
    return validate_document({"schemaVersion": 1, "status": "available", "first": dates[0], "asOf": dates[-1],
                              "sources": {symbol: snapshots[symbol][1] for symbol in URLS},
                              "series": [[day, a[day], b[day]] for day in dates]})


def compare_cached(previous, candidate, accept_revisions=False):
    """Never silently truncate or rewrite a successfully saved historical edition.

    Returns the overlap summary and the corrections to add to the revision log.
    """
    new = {row[0]: row[1:] for row in candidate["series"]}
    recent = {row[0] for row in previous["series"][-REVISION_SESSIONS:]}
    unchanged, revisions = [], []
    for day, *values in previous["series"]:
        if day not in new:
            raise ValueError(f"refresh omitted saved paired date {day}; previous edition retained")
        if new[day] == values:
            unchanged.append([day, *values])
            continue
        for symbol, old, close in zip(URLS, values, new[day]):
            if old == close:
                continue
            if not accept_revisions and (day not in recent or abs(close / old - 1) > REVISION_LIMIT):
                raise ValueError(f"refresh revised the saved {symbol} close on {day} from {old} to {close}, "
                                 "beyond the small recent corrections taken automatically; "
                                 "check the source, then use --refresh --accept-revisions")
            revisions.append({"date": day, "symbol": symbol, "replaced": old, "close": close,
                              "replacedRetrievedAt": previous["sources"][symbol]["retrievedAt"],
                              "retrievedAt": candidate["sources"][symbol]["retrievedAt"]})
    checks = sorted({0, len(unchanged) // 2, len(unchanged) - 1}) if unchanged else []
    return {"previousAsOf": previous["asOf"], "unchangedPairedRows": len(unchanged),
            "revisedPairedRows": len(previous["series"]) - len(unchanged),
            "spotChecks": [unchanged[i] for i in checks]}, revisions


def build(output=DEFAULT_OUTPUT, refresh=False, local_snapshots=None, accept_revisions=False):
    output = Path(output)
    previous = validate_document(json.loads(output.read_bytes())) if output.exists() else None
    if not refresh and local_snapshots is None:
        if previous is None:
            raise ValueError("no saved context; use --refresh or import two timestamped local CSVs")
        return previous
    if refresh and local_snapshots is not None:
        raise ValueError("choose an explicit network refresh or a cached-file import")
    # No write occurs until BOTH downloads, parsing, pairing and validation finish.
    snapshots = {symbol: fetch(symbol) for symbol in URLS} if refresh else local_snapshots
    candidate = pair_snapshots(snapshots)
    # Re-read immediately before replacement; do not discard a completed intervening update.
    if output.exists():
        previous = validate_document(json.loads(output.read_bytes()))
        candidate["overlapVerification"], revisions = compare_cached(previous, candidate, accept_revisions)
        log = previous.get("revisions", []) + revisions
        if log:
            candidate["revisions"] = log
            validate_document(candidate)
    atomic_text(output, json.dumps(candidate, ensure_ascii=False, separators=(",", ":"), allow_nan=False) + "\n")
    return candidate


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--refresh", action="store_true", help="explicitly download both current official CSVs")
    mode.add_argument("--check", action="store_true", help="validate saved paired data without networking")
    parser.add_argument("--accept-revisions", action="store_true",
                        help="after checking the source, take corrections of any size or age")
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--vix-file", type=Path, help="already downloaded official VIX CSV")
    parser.add_argument("--vix3m-file", type=Path, help="already downloaded official VIX3M CSV")
    parser.add_argument("--retrieved-at", help="documented retrieval timestamp, or ISO day if only the day is known")
    args = parser.parse_args()
    local = None
    if any((args.vix_file, args.vix3m_file, args.retrieved_at)):
        if not all((args.vix_file, args.vix3m_file, args.retrieved_at)) or args.refresh or args.check:
            parser.error("cached import needs both CSV paths and --retrieved-at, without --refresh/--check")
    if args.accept_revisions and not (args.refresh or args.vix_file):
        parser.error("--accept-revisions only applies to --refresh or a cached import")
    try:
        if args.vix_file:
            local = {symbol: snapshot(symbol, file.read_bytes(), args.retrieved_at)
                     for symbol, file in (("VIX", args.vix_file), ("VIX3M", args.vix3m_file))}
        doc = build(args.output, refresh=args.refresh, local_snapshots=local, accept_revisions=args.accept_revisions)
    except (OSError, HTTPException, UnicodeError, csv.Error, ValueError, TypeError, KeyError) as exc:
        parser.exit(1, f"Entry context unchanged: {exc}\n")
    print(json.dumps({"status": doc["status"], "asOf": doc["asOf"], "pairedObservations": len(doc["series"]),
                      "mode": "refresh" if args.refresh else "import" if local else "cached"}, ensure_ascii=False))


if __name__ == "__main__":
    main()
