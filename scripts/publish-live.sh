#!/usr/bin/env bash
# Replaces the branch "live" with the finished site from dist/.
set -euo pipefail
SHA="$(git rev-parse HEAD)"; URL="$(git remote get-url origin)"; AUTH="$(git config --get http.https://github.com/.extraheader || true)"
echo "$SHA" > dist/version.txt
cd dist
rm -rf .git; git init -q -b live
git add -A -f
git -c user.name="site build" -c user.email="actions@users.noreply.github.com" commit -q -m "Site built from $SHA"
git -c http.https://github.com/.extraheader="$AUTH" push -q --force "$URL" live
rm -rf .git
echo "Published $SHA"
