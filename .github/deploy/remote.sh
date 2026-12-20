#!/usr/bin/env bash
# Runs ON the Namecheap server (sent over SSH by .github/workflows/deploy.yml).
#
#   remote.sh <app_dir> <nodevenv_activate> <package_lock_sha256> <git_sha> <activate|rollback>
#
# activate: install npm packages if package-lock.json changed, swap the freshly
#           uploaded .next.new into place, restart the app.
# rollback: put the previous .next back and restart.
#
# Never touches data/seo.json (runtime data the site manages itself) or the
# environment variables stored in cPanel's Node.js selector.
set -euo pipefail

APP_DIR="$1"
ACTIVATE="$2"
LOCK_SHA="$3"
GIT_SHA="$4"
MODE="${5:-activate}"

cd "$APP_DIR"
mkdir -p tmp .deploy

restart_app() {
  # LiteSpeed + CloudLinux Node.js Selector restart the app when tmp/restart.txt changes.
  touch tmp/restart.txt
  # Extra nudge where the CloudLinux CLI is available; harmless if it is not.
  if command -v cloudlinux-selector >/dev/null 2>&1; then
    cloudlinux-selector restart --json --interpreter nodejs --app-root "$(basename "$APP_DIR")" >/dev/null 2>&1 || true
  fi
  echo "Restart requested."
}

if [ "$MODE" = "rollback" ]; then
  if [ ! -d .next.old ]; then
    echo "No previous build (.next.old) to roll back to." >&2
    exit 1
  fi
  rm -rf .next.failed
  mv .next .next.failed
  mv .next.old .next
  restart_app
  echo "Rolled back to the previous build (the failed one is in .next.failed)."
  exit 0
fi

if [ ! -d .next.new ]; then
  echo ".next.new is missing: the build upload did not complete." >&2
  exit 1
fi

# Install packages only when package-lock.json changed since the last deploy.
# Use `npm install`, never `npm ci`: node_modules is a symlink into the
# CloudLinux nodevenv, and `npm ci` would delete it.
if [ "$(cat .deploy/package-lock.sha256 2>/dev/null || true)" != "$LOCK_SHA" ]; then
  echo "package-lock.json changed (or first deploy): running npm install..."
  set +u
  # shellcheck disable=SC1090
  source "$ACTIVATE"
  set -u
  npm install --no-audit --no-fund --loglevel=error
  printf '%s\n' "$LOCK_SHA" > .deploy/package-lock.sha256
else
  echo "package-lock.json unchanged: skipping npm install."
fi

# Swap in the new build, keeping the previous one for rollback.
rm -rf .next.old
if [ -d .next ]; then
  mv .next .next.old
fi
mv .next.new .next

printf '%s %s\n' "$(date -u +%FT%TZ)" "$GIT_SHA" > .deploy/last-deploy.txt
restart_app
echo "Deployed $GIT_SHA (build $(cat .next/BUILD_ID))."
