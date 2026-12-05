#!/bin/bash
# =====================================================================
# JellyNow installer
# ---------------------------------------------------------------------
# Installs the NOW-style theme and home screen into Jellyfin's appdata
# folder, then restarts Jellyfin if it's already set up to load them.
#
#   bash install.sh                       # default: /mnt/user/appdata/jellyfin
#   bash install.sh /path/to/jellyfin     # other appdata folder
#
# Options (environment variables):
#   JF_CONTAINER=jellyfin   name of the Jellyfin container
#   JF_NO_RESTART=1         don't restart Jellyfin afterwards
#   JELLYNOW_REF=main       branch or tag to download when run via curl
#
# Needs the LinuxServer Jellyfin image (lscr.io / ghcr.io linuxserver).
# =====================================================================
set -euo pipefail

REPO_RAW="https://raw.githubusercontent.com/michaeln64/JellyNow/${JELLYNOW_REF:-main}"
APPDATA="${1:-/mnt/user/appdata/jellyfin}"
APPDATA="${APPDATA%/}"
CONTAINER="${JF_CONTAINER:-jellyfin}"

say()  { printf '\033[1;36m[jellynow]\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[jellynow]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[jellynow]\033[0m %s\n' "$*" >&2; exit 1; }

[ "$(id -u)" -eq 0 ] || die "Run this as root (on Unraid, use the web terminal)."
[ -d "$APPDATA" ] || die "Jellyfin appdata folder not found: $APPDATA
Pass the right folder, e.g.  bash install.sh /mnt/user/appdata/jellyfin"

# --- get the files: from this folder if it's a copy of the repo, else download
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
HERE="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" 2>/dev/null && pwd || echo "")"

FILES="web/jellynow.js web/jellynow.css init/90-jellynow.sh"
if [ -n "$HERE" ] && [ -f "$HERE/web/jellynow.js" ]; then
  say "Using files from $HERE"
  for f in $FILES; do mkdir -p "$TMP/$(dirname "$f")"; cp "$HERE/$f" "$TMP/$f"; done
else
  say "Downloading JellyNow (${JELLYNOW_REF:-main})"
  for f in $FILES; do
    mkdir -p "$TMP/$(dirname "$f")"
    curl -fsSL "$REPO_RAW/$f" -o "$TMP/$f" || die "Couldn't download $f.
If the JellyNow repository is private, make it public, or download it and run:  bash install.sh"
  done
fi

# --- install
mkdir -p "$APPDATA/custom-web" "$APPDATA/custom-cont-init.d"

cp "$TMP/web/jellynow.js"  "$APPDATA/custom-web/jellynow.js"
cp "$TMP/web/jellynow.css" "$APPDATA/custom-web/jellynow.css"
cp "$TMP/init/90-jellynow.sh" "$APPDATA/custom-cont-init.d/90-jellynow.sh"

# Windows line endings would stop the startup script running
sed -i 's/\r$//' "$APPDATA/custom-cont-init.d/90-jellynow.sh"
# LinuxServer only runs startup scripts owned by root
chown root:root "$APPDATA/custom-cont-init.d/90-jellynow.sh"
chmod 755 "$APPDATA/custom-cont-init.d/90-jellynow.sh"
chmod 644 "$APPDATA/custom-web/jellynow.js" "$APPDATA/custom-web/jellynow.css"

# tidy up files from the earlier manual setup
rm -f "$APPDATA/custom-cont-init.d/90-now-hero.sh" "$APPDATA/custom-web/now-hero.js"

say "Installed into $APPDATA"
say "  custom-web/jellynow.js           (NOW home screen)"
say "  custom-web/jellynow.css          (NOW theme)"
say "  custom-cont-init.d/90-jellynow.sh (loads them at every start)"

# --- check the container and restart it
if ! command -v docker >/dev/null 2>&1 || ! docker inspect "$CONTAINER" >/dev/null 2>&1; then
  warn "No container called '$CONTAINER' found. If yours has another name, run:"
  warn "  JF_CONTAINER=yourname bash install.sh $APPDATA"
  exit 0
fi

IMAGE=$(docker inspect -f '{{.Config.Image}}' "$CONTAINER")
case "$IMAGE" in
  *linuxserver*) ;;
  *) warn "'$CONTAINER' uses $IMAGE. JellyNow needs the LinuxServer image"
     warn "(ghcr.io/linuxserver/jellyfin), which runs startup scripts." ;;
esac

MOUNTS=$(docker inspect -f '{{range .Mounts}}{{.Destination}} {{end}}' "$CONTAINER")
if [[ " $MOUNTS " != *" /custom-cont-init.d "* || " $MOUNTS " != *" /custom-web "* ]]; then
  echo
  warn "One more step: give Jellyfin these two folders, then recreate it."
  echo
  echo "  Docker Compose - add under jellyfin: volumes:"
  echo "      - $APPDATA/custom-cont-init.d:/custom-cont-init.d:ro"
  echo "      - $APPDATA/custom-web:/custom-web:ro"
  echo
  echo "  Unraid Docker template - Add another Path, twice:"
  echo "      Container Path /custom-cont-init.d  ->  Host Path $APPDATA/custom-cont-init.d"
  echo "      Container Path /custom-web          ->  Host Path $APPDATA/custom-web"
  echo
  warn "Then recreate Jellyfin so it picks up the folders: 'Compose Up' for Compose,"
  warn "or 'Apply' in the Unraid template. A plain restart isn't enough."
  exit 0
fi

if [ "${JF_NO_RESTART:-0}" = "1" ]; then
  say "Done. Restart Jellyfin to load JellyNow."
  exit 0
fi

say "Restarting $CONTAINER..."
docker restart "$CONTAINER" >/dev/null
for _ in $(seq 1 30); do
  sleep 2
  if docker logs --since 2m "$CONTAINER" 2>&1 | grep -q '\[jellynow\] done'; then
    docker logs --since 2m "$CONTAINER" 2>&1 | grep '\[jellynow\]' | sed 's/^/  /'
    say "Done. Open Jellyfin and press Ctrl+Shift+R (Cmd+Shift+R on a Mac)."
    exit 0
  fi
done
warn "Jellyfin restarted but JellyNow's startup message didn't appear yet."
warn "Check with:  docker logs $CONTAINER 2>&1 | grep jellynow"
