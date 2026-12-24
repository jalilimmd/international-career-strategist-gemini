#!/usr/bin/env bash
# Look up employers in the IND public register of recognised sponsors (purpose: work),
# snapshot of 1 December 2026. A match means the employer may file highly skilled
# migrant / EU Blue Card applications. It does NOT mean the employer is hiring.
#
# Usage:
#   scripts/sponsor_lookup.sh "Booking" "Adyen" "GoDutch"
#
# Refresh the snapshot (takes a minute):
#   curl -s -A "Mozilla/5.0" https://ind.nl/en/public-register-recognised-sponsors/public-register-work \
#     | w3m -dump -cols 200 -no-graph -T text/html > /tmp/register.txt
#   then rebuild data/ind-register-work-<date>.tsv.gz with the two-column layout name<TAB>kvn_number
set -euo pipefail

here="$(cd "$(dirname "$0")/.." && pwd)"
reg="$here/data/ind-register-work-2026-12-01.tsv.gz"

if [ "$#" -eq 0 ] || [ ! -f "$reg" ]; then
  echo "usage: $0 <employer-name-fragment> [more fragments...]" >&2
  exit 2
fi

status=0
for q in "$@"; do
  hits="$(zcat "$reg" | awk -F'\t' -v q="${q,,}" '{ n = tolower($1); if (index(n, q)) print $1 "\t" $2 }')"
  if [ -n "$hits" ]; then
    echo "SPONSOR  | $q"
    printf '%s\n' "$hits" | sed 's/^/           /'
  else
    echo "no match | $q"
    status=1
  fi
done
exit "$status"
