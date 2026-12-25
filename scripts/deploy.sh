#!/usr/bin/env bash
# Asks the server to fetch the branch "live" and waits until it reports this version.
set -euo pipefail
SITE="${SITE:-https://celebrity-reputation-management.com}"; WANT="$(cat dist/version.txt)"
for i in $(seq 1 12); do
  ANSWER="$(curl -sS --max-time 130 "$SITE/api/update.php" 2>&1 || true)"
  echo "$ANSWER" | head -c 400; echo
  if grep -q "\"version\":\"$WANT\"" <<< "$ANSWER" && ! grep -q '"error"' <<< "$ANSWER"; then echo "Live: $WANT"; exit 0; fi
  sleep 20
done
echo "::error::The server did not report version $WANT"; exit 1
