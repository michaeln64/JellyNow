#!/bin/bash
# ---------------------------------------------------------------------
# JellyNow startup script (LinuxServer custom-cont-init.d)
#
# Runs every time the Jellyfin container starts. It:
#   1. removes the Abyss Spotlight and any older JellyNow/now-hero lines
#   2. copies jellynow.js and jellynow.css into Jellyfin's web folder
#   3. adds one <link> and one <script> line to index.html
#   4. swaps Jellyfin's app and tab icons for JellyNow's (icons folder),
#      so "Add to Home Screen" uses the JellyNow logo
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
  -e 's#<meta[^>]*data-jellynow[^>]*>##g' \
  -e 's#rel="jn-off-([a-z -]+)"#rel="\1"#g' \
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

# 4. App and tab icons. Jellyfin's own icon lines are switched off by
#    renaming them (rel="jn-off-..."), never deleted, and step 1 puts them
#    back at every start, as uninstall does.
if [ -d "$SRC/icons" ]; then
  cp -r "$SRC/icons" "$WEB/jellynow/icons"
  cat > "$WEB/jellynow/manifest.json" <<'MANIFEST'
{
  "name": "JellyNow",
  "short_name": "JellyNow",
  "description": "Jellyfin, with the JellyNow look",
  "start_url": "../index.html#/home",
  "scope": "../",
  "display": "standalone",
  "theme_color": "#0b1315",
  "background_color": "#0b1315",
  "icons": [
    { "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
MANIFEST
  sed -i -E \
    -e 's#rel="(manifest|apple-touch-icon|shortcut icon|icon)"#rel="jn-off-\1"#g' \
    "$INDEX"
  sed -i "s#</head>#<link rel=\"manifest\" href=\"jellynow/manifest.json?v=$VER\" data-jellynow><link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"jellynow/icons/apple-touch-icon.png?v=$VER\" data-jellynow><link rel=\"icon\" type=\"image/svg+xml\" href=\"jellynow/icons/favicon.svg?v=$VER\" data-jellynow><link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"jellynow/icons/favicon-32.png?v=$VER\" data-jellynow><meta name=\"apple-mobile-web-app-title\" content=\"JellyNow\" data-jellynow></head>#" "$INDEX"
  echo "[jellynow] app and tab icons installed"
fi

chmod -R a+rX "$WEB/jellynow"
echo "[jellynow] done ($WEB)"
