#!/bin/bash
# =====================================================================
# JellyNow uninstaller
#   bash uninstall.sh                     # default: /mnt/user/appdata/jellyfin
#   bash uninstall.sh /path/to/jellyfin
# Removes JellyNow's files and its lines from Jellyfin's web page, then
# restarts Jellyfin. The two volume lines can stay; they do nothing
# once the files are gone.
# =====================================================================
set -euo pipefail

APPDATA="${1:-/mnt/user/appdata/jellyfin}"
APPDATA="${APPDATA%/}"
CONTAINER="${JF_CONTAINER:-jellyfin}"

say() { printf '\033[1;36m[jellynow]\033[0m %s\n' "$*"; }

[ "$(id -u)" -eq 0 ] || { echo "Run this as root." >&2; exit 1; }

rm -f "$APPDATA/custom-cont-init.d/90-jellynow.sh" \
      "$APPDATA/custom-web/jellynow.js" \
      "$APPDATA/custom-web/jellynow.css"
say "Removed JellyNow files from $APPDATA"

if command -v docker >/dev/null 2>&1 && docker inspect "$CONTAINER" >/dev/null 2>&1; then
  docker exec -u 0 "$CONTAINER" sh -c '
    for d in /usr/share/jellyfin/web /jellyfin/jellyfin-web; do
      [ -f "$d/index.html" ] || continue
      sed -i -E -e "s#<script[^>]*data-jellynow[^>]*></script>##g" \
                -e "s#<link[^>]*data-jellynow[^>]*>##g" "$d/index.html"
      rm -rf "$d/jellynow"
    done' || true
  docker restart "$CONTAINER" >/dev/null
  say "Restarted $CONTAINER. Press Ctrl+Shift+R in your browser."
else
  say "Restart Jellyfin to finish."
fi
