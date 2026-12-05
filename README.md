# JellyNow

A NOW-style look for Jellyfin: a big rotating banner, wide 16:9 tiles with the
title written inside, "Continue Watching" and "Next Up" rows that start with a
label tile, and a dark teal-black theme with a teal focus outline.

No Jellyfin plugins. JellyNow is a theme (CSS) and a small home-screen script
that only talks to your own Jellyfin server, using whoever is signed in, so
each user only sees their own libraries and watch progress.

## What you get

- **Banner:** random films and shows from your libraries, with a studio label,
  the title in thin capitals, genre, seasons or running time, year, age rating
  and a two-line description. Changes every 9 seconds; click to open the title.
- **Home / New and Trending:** your newest films and shows, overlapping the
  bottom of the banner like NOW.
- **Continue Watching** and **Next Up**, each starting with a "View All" tile.
- **Recently added in …** a row for each film and TV library.
- **Theme:** teal-black background, text-only top bar with a bold wordmark,
  near-square tiles with a teal outline, white Play buttons, quieter row titles.
- Removes the Abyss Spotlight banner if it's installed.

## Requirements

- The **LinuxServer** Jellyfin image (`ghcr.io/linuxserver/jellyfin` or
  `lscr.io/linuxserver/jellyfin`). JellyNow uses its startup-script folder.
- Tested on Jellyfin 12 (Modern layout). Each user's
  **Settings → Display → Theme** must be **Dark**.

## Install (one command)

Run on the server as root. On Unraid, use the web terminal (`>_`, top right).

```bash
curl -fsSL https://raw.githubusercontent.com/michaeln64/JellyNow/main/install.sh | bash
```

Different appdata folder or container name:

```bash
curl -fsSL https://raw.githubusercontent.com/michaeln64/JellyNow/main/install.sh \
  | JF_CONTAINER=jellyfin bash -s -- /mnt/user/appdata/jellyfin
```

> The one-line install only works while this repository is **public**. If it's
> private, download it (Code → Download ZIP), copy it to the server, unzip, and
> run `bash install.sh` from inside the folder.

The installer puts three files in your Jellyfin appdata folder:

```
/mnt/user/appdata/jellyfin/
├── custom-cont-init.d/90-jellynow.sh   # runs at every Jellyfin start
└── custom-web/
    ├── jellynow.js                      # NOW home screen
    └── jellynow.css                     # NOW theme
```

### First time only: give Jellyfin the two folders

If Jellyfin can't see those folders yet, the installer tells you. Add them,
recreate the container, and you're done.

**Docker Compose**, under `jellyfin:` → `volumes:`

```yaml
      - /mnt/user/appdata/jellyfin/custom-cont-init.d:/custom-cont-init.d:ro
      - /mnt/user/appdata/jellyfin/custom-web:/custom-web:ro
```

**Unraid Docker template:** edit Jellyfin → *Add another Path, Port, Variable…*
→ Path, twice:

| Container Path        | Host Path                                      |
|-----------------------|------------------------------------------------|
| `/custom-cont-init.d` | `/mnt/user/appdata/jellyfin/custom-cont-init.d` |
| `/custom-web`         | `/mnt/user/appdata/jellyfin/custom-web`         |

Then open Jellyfin and press **Ctrl+Shift+R** (Cmd+Shift+R on a Mac).

Check it loaded:

```bash
docker logs jellyfin 2>&1 | grep jellynow
```

## Settings

Edit `custom-web/jellynow.js` (the `CONFIG` block at the top) and restart
Jellyfin:

| Setting               | Default         | What it does                                  |
|-----------------------|-----------------|-----------------------------------------------|
| `heroItems`           | `8`             | Titles in the banner                          |
| `heroIntervalMs`      | `9000`          | Time on each banner title (ms)                |
| `heroTypes`           | `Movie,Series`  | What the banner features                      |
| `rowSize`             | `16`            | Tiles per row                                 |
| `replaceJellyfinRows` | `true`          | Hide Jellyfin's own home rows (My Media etc.) |

Colours are at the top of `custom-web/jellynow.css` (`--now-bg`,
`--now-focus` and so on).

To use only the theme, delete `custom-web/jellynow.js`. To use only the home
screen, delete `custom-web/jellynow.css`. Restart Jellyfin after either.

## Updating

Run the install command again. It replaces the files and restarts Jellyfin.

## Uninstall

```bash
curl -fsSL https://raw.githubusercontent.com/michaeln64/JellyNow/main/uninstall.sh | bash
```

or `bash uninstall.sh` from a downloaded copy. The two volume lines can stay;
they do nothing once the files are gone.

## Where it shows

Jellyfin's web interface and apps built on it: browsers, Jellyfin Media
Player, and the Android and iOS apps. Native TV apps such as Swiftfin, Android
TV, Roku and Tizen draw their own screens and aren't affected.

## How it works

LinuxServer images run any script in `/custom-cont-init.d` when the container
starts. `90-jellynow.sh` copies the two files into Jellyfin's web folder and
adds one `<link>` and one `<script>` line to `index.html`. Jellyfin updates
replace the web folder, so the script redoes this on every start.
