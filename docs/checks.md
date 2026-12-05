# Checks before merging (the repo is private)

The Muslimo repo is private on a free GitHub plan, which gives only 2,000 Actions minutes a month. The full CI
takes about 19 minutes a run, so `.github/workflows/ci.yml` now runs only while the repo is public. Every job is
skipped (and costs nothing) while it is private.

So whoever opens a pull request runs the same checks before merging, on the PR's branch after merging the latest
`main` into it:

```bash
npm ci
npm run typecheck
npm test -- --ci                                   # never two jest runs at once
node --test scripts/obsidian-import/lib.test.mjs
npx expo export --platform android --platform ios --output-dir /tmp/sira-export
node scripts/check-release-config.mjs
npx expo export --platform web --output-dir dist-web && node scripts/smoke-web.mjs dist-web
pip install -r backend/requirements-dev.txt && python -m pytest backend/tests -q
```

A change that touches only one side may skip the other side's checks (for example a backend-only change needs
only the last line; a change to lessons or app code needs everything but the last line). Say in the PR which checks
ran and that they passed.

## The website

GitHub Pages is off for a private repo, so the live site is the public `Fahadbin-Alam/Fahadbin-Alam.github.io`
repo. After merging any change under `site/` (or `scripts/build-site.mjs`), publish it:

```bash
node scripts/build-site.mjs
git clone --depth 1 https://github.com/Fahadbin-Alam/Fahadbin-Alam.github.io /tmp/user-site
scripts/sync-public-site.sh /tmp/user-site
# then commit in /tmp/user-site and push it to main (or open and merge a PR there)
```

The "Publish support and privacy pages" workflow does this by itself once a `USER_SITE_TOKEN` secret (a token
that can write to that repo) is added to this repo.
