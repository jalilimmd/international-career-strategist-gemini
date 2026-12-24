#!/usr/bin/env python3
"""Discover new English-speaking security jobs in Germany and the Netherlands.

Sources (no API key needed):
  * englishjobsingermany.com  (/germany/security)   jobs whose ad is 100% English
  * englishjobsinnetherlands.com (/netherlands/security)
  * Greenhouse job boards of security vendors      (public board API)

Usage:
  discover_jobs.py ej            EJIG + EJIN security listings; print jobs not seen before
  discover_jobs.py gh [tokens]   Greenhouse boards (default list below); security-ish titles
  discover_jobs.py all           both
  discover_jobs.py list          print everything already discovered (data/discovered_jobs.csv)

State: data/seen_jobs.json (URLs already reported). Delete it to re-report everything.
"""
import csv
import json
import os
import re
import sys
import time
from datetime import date

import requests

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
SEEN = os.path.join(DATA, "seen_jobs.json")
OUT = os.path.join(DATA, "discovered_jobs.csv")

UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) "
      "Chrome/130.0 Safari/537.36")
HEADERS = {"User-Agent": UA, "Accept-Language": "en-US,en;q=0.9"}

EJ_PAGES = {
    "DE": "https://www.englishjobsingermany.com/germany/security",
    "NL": "https://www.englishjobsinnetherlands.com/netherlands/security",
}
# Greenhouse board tokens of vendors that hire security staff in Europe.
GH_TOKENS = [
    "elastic", "gitlab", "grafanalabs", "bitwarden", "jetbrains", "adyen",
]
TITLE_RE = re.compile(
    r"security|devsec|appsec|application security|detection|incident|\bsoc\b|"
    r"threat|vulnerab|product security|cloud security|red team|platform security",
    re.I,
)
GEO_RE = re.compile(r"Germany|Netherlands|Amsterdam|Berlin|Munich|EMEA")
# Commercial roles that match "security" but are not security engineering.
SKIP_RE = re.compile(r"sales|account exec|marketing|customer success|success manager|"
                     r"recruiter|business development|SDR", re.I)


def load_seen():
    if os.path.exists(SEEN):
        return set(json.load(open(SEEN, encoding="utf-8")))
    return set()


def save_seen(seen):
    os.makedirs(DATA, exist_ok=True)
    json.dump(sorted(seen), open(SEEN, "w", encoding="utf-8"))


def append_csv(rows):
    os.makedirs(DATA, exist_ok=True)
    new = not os.path.exists(OUT)
    with open(OUT, "a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if new:
            w.writerow(["first_seen", "country", "board", "title", "company", "location", "url"])
        for r in rows:
            w.writerow([date.today().isoformat(), r[0], r[1], r[2], r[3], r[4], r[5]])


def fetch(url, **kw):
    for attempt in range(3):
        try:
            r = requests.get(url, headers=HEADERS, timeout=40, **kw)
            if r.status_code == 200:
                return r
        except requests.RequestException:
            pass
        time.sleep(2 + attempt)
    return None


def ej_jobs(country, url):
    r = fetch(url)
    if r is None:
        print(f"  ! could not fetch {url}")
        return []
    items = re.findall(
        r'"@type":"ListItem","position":\d+,"url":"([^"]+)","name":"([^"]+)"', r.text)
    jobs = []
    for job_url, name in items:
        if " at " not in name:
            continue
        title, company = name.rsplit(" at ", 1)
        jobs.append((country, "EJIG" if country == "DE" else "EJIN",
                     title.strip(), company.strip(), "", job_url))
    return jobs


def gh_jobs(token):
    r = fetch(f"https://boards-api.greenhouse.io/v1/boards/{token}/jobs",
              params={"content": "false"})
    if r is None:
        print(f"  ! board '{token}' not reachable (404 means unknown token)")
        return []
    jobs = []
    for j in r.json().get("jobs", []):
        title = j.get("title", "")
        loc = j.get("location", {}).get("name", "")
        if TITLE_RE.search(title) and GEO_RE.search(loc) and not SKIP_RE.search(title):
            jobs.append(("EU", f"greenhouse:{token}", title, token, loc,
                         j.get("absolute_url", "")))
    return jobs


def report(new):
    if not new:
        print("no new jobs since the last run")
        return
    print(f"{len(new)} new job(s):")
    for country, board, title, company, loc, url in new:
        where = loc or country
        print(f"  [{country}] {title} | {company} | {where}\n      {url}")
    append_csv(new)


def main():
    cmd = sys.argv[1] if len(sys.argv) > 1 else "all"
    if cmd == "list":
        if os.path.exists(OUT):
            with open(OUT, encoding="utf-8") as f:
                for i, row in enumerate(csv.reader(f)):
                    if i == 0 or i > 80:
                        continue
                    print(" | ".join(row[1:6]))
        return
    seen = load_seen()
    found = []
    if cmd in ("ej", "all"):
        for country, url in EJ_PAGES.items():
            found += ej_jobs(country, url)
    if cmd in ("gh", "all"):
        tokens = sys.argv[2:] or GH_TOKENS
        for t in tokens:
            found += gh_jobs(t)
    new = [f for f in found if f[5] not in seen]
    report(new)
    save_seen(seen | {f[5] for f in found})


if __name__ == "__main__":
    main()
