#!/usr/bin/env bash
# Publishes the built website (_site/, from `node scripts/build-site.mjs`) into a clone of the always-public
# Fahadbin-Alam/Fahadbin-Alam.github.io repo, which GitHub Pages serves (getmuslimo.com once its custom domain is
# set). This app repo is private, so its own Pages site is off and that repo is the only live copy of the site.
#
#   node scripts/build-site.mjs && scripts/sync-public-site.sh /path/to/Fahadbin-Alam.github.io
#
# Writes the site to the repo root (getmuslimo.com/...) and a full copy to Muslimo/ (old
# fahadbin-alam.github.io/Muslimo/... links, including app-version.json that shipped builds read). Files the
# user-site repo keeps for itself (CNAME, app-ads.txt, README.md, Islamic-Learning-Duolingo-Style/) are left alone.
# Then commit and push that clone yourself.
set -euo pipefail
dest="${1:?usage: sync-public-site.sh <clone of Fahadbin-Alam.github.io>}"
src="$(cd "$(dirname "$0")/.." && pwd)/_site"
[ -f "$src/index.html" ] || { echo "Build the site first: node scripts/build-site.mjs" >&2; exit 1; }
[ -d "$dest/.git" ] || { echo "$dest is not a git clone" >&2; exit 1; }

rm -rf "$dest/Muslimo"
mkdir -p "$dest/Muslimo"
cp -a "$src/." "$dest/Muslimo/"
rm -f "$dest/Muslimo/.nojekyll" "$dest/Muslimo/CNAME"

# Root: copy over the top (no delete, so the repo's own files stay); CNAME is the user-site repo's to own.
( cd "$src" && find . -type f ! -name CNAME ! -name .nojekyll ) | while read -r f; do
  mkdir -p "$dest/$(dirname "$f")"
  cp -a "$src/$f" "$dest/$f"
done
touch "$dest/.nojekyll"
echo "Copied the site into $dest (root and Muslimo/)."
