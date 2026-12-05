#!/bin/bash
# ---------------------------------------------------------------------
# JellyNow startup script (LinuxServer custom-cont-init.d)
#
# Runs every time the Jellyfin container starts. It:
#   1. removes the Abyss Spotlight and any older JellyNow/now-hero lines
#   2. copies jellynow.js and jellynow.css into Jellyfin's web folder
#   3. adds one <link> and one <script> line to index.html
# Jellyfin updates replace the web folder, so redoing this at every
# start keeps JellyNow in place.
#
# Files come from /custom-web if that folder is mapped, otherwise from
# /config/jellynow (inside Jellyfin's own config folder).
# To turn a part off, delete its file and restart Jellyfin.
# ---------------------------------------------------------------------

SRC=""
for s in /custom-web /config/jellynow; do
  if [ -f "$s/jellynow.js" ] || [ -f "$s/jellynow.css" ]; then SRC="$s"; break; fi
done
if [ -z "$SRC" ]; then
  echo "[jellynow] no jellynow.js or jellynow.css found in /custom-web or /config/jellynow"
fi

for d in /usr/share/jellyfin/web /jellyfin/jellyfin-web; do
  [ -f "$d/index.html" ] && WEB="$d" && break
done

if [ -z "$WEB" ]; then
  echo "[jellynow] Jellyfin web folder not found, skipping"
  exit 0
fi

INDEX="$WEB/index.html"

# 1. Clean up: Abyss Spotlight, the earlier now-hero.js, and our own
#    lines (re-added below so they're always current)
sed -i -E \
  -e 's#<script[^>]*data-abyss-spotlight[^>]*></script>##g' \
  -e 's#<script[^>]*now-hero\.js[^>]*></script>##g' \
  -e 's#<script[^>]*data-jellynow[^>]*></script>##g' \
  -e 's#<link[^>]*data-jellynow[^>]*>##g' \
  "$INDEX"
rm -f "$WEB/ui/spotlight-loader.js" "$WEB/ui/spotlight.html" "$WEB/now-hero.js"
rmdir "$WEB/ui" 2>/dev/null
rm -rf "$WEB/jellynow"

# 2. Copy files
mkdir -p "$WEB/jellynow"
VER=$(date +%s)   # changes every start, so browsers fetch the new files

if [ -f "$SRC/jellynow.css" ]; then
  cp "$SRC/jellynow.css" "$WEB/jellynow/jellynow.css"
  sed -i "s#</head>#<link rel=\"stylesheet\" href=\"jellynow/jellynow.css?v=$VER\" data-jellynow></head>#" "$INDEX"
  echo "[jellynow] theme installed"
fi

if [ -f "$SRC/jellynow.js" ]; then
  cp "$SRC/jellynow.js" "$WEB/jellynow/jellynow.js"
  sed -i "s#</body>#<script src=\"jellynow/jellynow.js?v=$VER\" defer data-jellynow></script></body>#" "$INDEX"
  echo "[jellynow] home screen installed"
fi

[ -f "$SRC/jellynow-version.json" ] && cp "$SRC/jellynow-version.json" "$WEB/jellynow/jellynow-version.json"

if [ -f "$SRC/jellynow.json" ]; then
  cp "$SRC/jellynow.json" "$WEB/jellynow/jellynow.json"
  echo "[jellynow] your settings (jellynow.json) loaded"
fi

chmod -R a+rX "$WEB/jellynow"
echo "[jellynow] done ($WEB)"
