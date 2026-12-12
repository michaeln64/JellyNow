# JellyNow

A NOW-style look for Jellyfin: a big rotating banner, wide 16:9 tiles with the
title written inside, "Continue Watching" and "Next Up" rows that start with a
label tile, and a dark teal-black theme with a teal focus outline.

No Jellyfin plugins. JellyNow is a theme (CSS) and a small home-screen script
that only talks to your own Jellyfin server, using whoever is signed in, so
each user only sees their own libraries and watch progress.

## What you get

The full list, with notes on how it's built, is in [FEATURES.md](FEATURES.md).

- **Banner:** random films and shows from your libraries, with a studio label,
  the title in thin capitals, genre, seasons or running time, year, age rating
  and a two-line description. Changes every 9 seconds; click to open the title.
- **Home / New and Trending:** big tiles of your newest films and shows,
  overlapping the bottom of the banner, led by a NOW-style card for whatever
  you watched last ("Continue Watching … 26 mins left").
- **Next Up**, starting with a "View All" tile. (A separate Continue Watching
  row is available with `showContinueRow: true`.)
- Square album tiles for music.
- **A row for each library** with a "View All" tile: films as portrait
  posters, then shows as posters (one per show), then music as square covers.
- **Movie Collections** straight under the films row, as small tiles.
- **Networks** under the shows row: Netflix, Apple TV, HBO, FOX, Paramount+,
  Prime Video, Hulu, CBS and Disney+, with how many of your shows each has.
  Each tile opens a browse screen of just that network's shows. Change the
  list, its order, or the names each network goes by in `networks` in
  `CONFIG`.
- **Top menu** like NOW: your server name as the logo on the left, then a
  search icon, Home, your libraries and a settings cog centred across the
  bar, with a thin underline under the page you're on. The cog opens the
  profile menu (Profile, Settings, Dashboard, Sign Out…), so the profile
  picture is hidden. On phones it's laid out like the NOW app: your server
  name in the middle with the cog on the right, tabs for Home and your
  libraries underneath, and Home / Search / Next Up along the bottom.
- **Movies, Shows and Music pages** in NOW's browse style: a poster grid on
  the left (square covers for music) with "Recently Added / A–Z / Top Rated"
  (music: "Recently Added / Albums A–Z / Artists A–Z", where Artists lists
  the artists themselves, with their picture and name)
  and a "1 of 558" counter, and the selected title's backdrop and details on
  the right (stars, year, running time or seasons, age rating, description).
- **View All** on Next Up, Movie Collections and Networks opens NOW-style
  pages too: Next Up and Networks as big wide pictures, Collections as
  posters with Recently Added / A–Z / Top Rated.
- **Film and show pages** like NOW: full-screen backdrop, the title's logo,
  stars, year, running time or seasons, genres, age rating and picture/sound
  badges (4K, HD, HDR, Dolby Vision, 5.1, 7.1, Subtitles), description, who's
  in it, a white **Play / Resume** button (with time left), then **Start
  over**, **Trailer**, **Mark watched**, Cast and **Party** (watch together) as icons with
  small labels beside it. Shows get **Play S1:E3** for the
  next episode, season tabs and episode cards with pictures and synopses
  (select one to play it). Then a **Cast** row and **More Like This**.
  Playback uses Jellyfin's own player, so nothing about playing changes.
  **Episodes** get the same page: the show's logo, "S1:E3 · title",
  Resume / Start over / Mark watched / Go to show, and the rest of the season.
  People keep Jellyfin's page.
- **Album pages** to match: the cover over a blurred copy of itself, title,
  artist, year, tracks, length and genres, **Play / Shuffle / Instant Mix**,
  the track list (select a track to play the album from there), then more by
  the same artist.
- **Artist pages** too: their photo over their backdrop, album count,
  genres and biography, **Play / Shuffle / Instant Mix**, then their albums.
- **Collection pages** in the film style: the collection's backdrop (or its
  newest film's), number of films and the years they span, **Play / Shuffle /
  Mark watched**, then every film in it as posters, oldest first.
- **AirPlay** (iPhone, iPad, Mac Safari) or **Cast** to Google devices
  (Chrome, Android), and **Party** (SyncPlay, watch together), sit with the Play buttons on film,
  show and album pages instead of in the top bar.
- **Settings page** behind the cog, in the same style: your picture and name,
  then Profile, Quick Connect, Remote Control (phones only), Playback, Subtitles, Display,
  Home, Controls, and for admins Dashboard and Metadata Manager, each with a
  short description. Choosing one opens its settings on the right, beside
  the list, restyled to match (they're Jellyfin's own forms, so everything
  saves as before). Dashboard, Metadata Manager and Remote Control open full
  screen. Sign Out asks you to press it twice.
  On Display, the options that would undo JellyNow (Display mode, Theme,
  Disable server-provided custom CSS, Custom CSS, Server Dashboard theme) are
  hidden, along with ones that no longer do anything (Details Banner,
  Library page size, Backdrops).
  **Updates** shows the installed version and checks GitHub for a newer one
  (a quick check each time a page loads), lists what's changed, and gives the one-line
  command to update with a Copy button. A teal dot on the cog means an
  update is out.
- **Sign-in** like NOW: "Who's watching?" with everyone's picture, then a
  PIN pad (keypad, keyboard or remote). The PIN is simply that account's
  Jellyfin password set to digits (Settings → Profile), so nothing changes on
  the server; "Use password instead" is there for accounts with a normal
  password, plus Other user and Quick Connect, all in the same style.
  Because a 4-digit PIN is easy to guess, make sure Dashboard → Users →
  (user) → "Maximum number of failed login attempts before user is locked
  out" is set, especially if your server is reachable from the internet.
  `#/login?jn=0` always opens Jellyfin's own sign-in page.
- **Remote and arrow keys** on every NOW page: Home, Movies/Shows/Music,
  search and film/show pages. Up and down move row by row, left and right
  along a row, Up from the top reaches the menu, OK opens. Back returns to the
  tile you were on. On a keyboard, Backspace or Escape goes back.
- **Fast:** the home screen is kept on the device and appears instantly, then
  refreshes quietly; pictures are WebP where possible and only load as they
  come into view; a film's details and backdrop start loading as soon as its
  tile is selected, so its page usually opens at once.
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

The installer looks at your Jellyfin container and uses the folders it
already has:

- `90-jellynow.sh` goes in whatever folder is mapped to `/custom-cont-init.d`
  (the LinuxServer startup-script folder).
- `jellynow.js` and `jellynow.css` go in `/custom-web` if you've mapped it,
  otherwise in `jellynow/` inside Jellyfin's config folder, which Jellyfin can
  always see.
- If it finds Abyss Spotlight's startup script (`abyss-spotlight.sh`), it
  removes it, since that puts the Abyss banner back at every start.

Then it restarts Jellyfin. Open Jellyfin and press **Ctrl+Shift+R**
(Cmd+Shift+R on a Mac).

### Only if asked: give Jellyfin a startup-script folder

If Jellyfin has no `/custom-cont-init.d` folder yet, the installer tells you
the one line to add. Add it and **recreate** the container (a plain restart
isn't enough), then run the installer again.

**Docker Compose**, under `jellyfin:` → `volumes:`

```yaml
      - /mnt/user/appdata/jellyfin/custom-cont-init.d:/custom-cont-init.d:ro
```

**Unraid Docker template:** edit Jellyfin → *Add another Path, Port, Variable…*
→ Path: Container Path `/custom-cont-init.d`, Host Path
`/mnt/user/appdata/jellyfin/custom-cont-init.d` → **Apply**.

### Loading the theme from GitHub instead (not recommended)

Installed normally, the theme is part of the page and is ready before anything
shows. Loaded from GitHub through Custom CSS, Jellyfin only fetches it after
the page has appeared, so for about a second each time the page loads you see
Jellyfin's own look first. If you still want to, put this in
**Dashboard → Branding → Custom CSS** (the repository must be public):

```css
@import url('https://cdn.jsdelivr.net/gh/michaeln64/JellyNow@main/web/jellynow.css');
```

Then install only the home screen, so the theme isn't loaded twice:

```bash
curl -fsSL https://raw.githubusercontent.com/michaeln64/JellyNow/main/install.sh | JELLYNOW_NO_CSS=1 bash
```

jsDelivr can take up to 12 hours to pick up changes to `@main`. To refresh it
now, open
`https://purge.jsdelivr.net/gh/michaeln64/JellyNow@main/web/jellynow.css`.

Check it loaded:

```bash
docker logs jellyfin 2>&1 | grep jellynow
```

### Network logos

Each network shows its logo in white over the network's picture. Netflix,
Apple TV, HBO, FOX, Paramount+ and CBS use logos from
[Simple Icons](https://simpleicons.org) (CC0), built into the script. Prime
Video, Hulu and Disney+ load white logos from the
[selfh.st icon collection](https://selfh.st/icons/) (CC BY 4.0) through
jsDelivr; if one can't load, the network's name shows instead. Networks you
add yourself show their name. `"logoScale"` makes a logo bigger or smaller,
for example `1.5`. To use your own picture for a
network, add `"logo"` with its address to that network in `networks` in
`jellynow.json`, for example
`{ "name": "Hulu", "match": ["Hulu"], "logo": "https://…/hulu.png" }`.
Any colour logo with a clear background works: it's shown in white.

## App icon

When you add Jellyfin to your phone's home screen (Safari: Share → Add to
Home Screen; Chrome: ⋮ → Add to Home screen), it's called **JellyNow** and gets the **JellyNow logo**,
a white jellyfish in a teal jelly blob on near-black, and the browser tab shows
it too. The logo files and colour codes are in [`branding/`](branding/). If you
added it before, remove the old icon and add it again: phones keep the old
picture. To keep Jellyfin's own icons, install with `JELLYNOW_NO_ICONS=1`.

The page Jellyfin shows while it starts up gets the JellyNow logo, name and
colours too (its messages stay as Jellyfin wrote them). To keep
Jellyfin's own start-up page, install with `JELLYNOW_NO_STARTUP=1`.

## Settings

Your settings live in **`jellynow.json`**, next to `jellynow.js` (usually
`/mnt/user/appdata/jellyfin/custom-web/jellynow.json`; the installer prints the
exact path). The installer creates it the first time and **never overwrites
it**, so your choices survive updates. Change a value, save, and restart
Jellyfin. Leave a setting out to use the default; `jellynow.example.json`
beside it always has the full, current list.

```json
{
  "heroItems": 5,
  "showNetworks": false
}
```

| Setting               | Default         | What it does                                  |
|-----------------------|-----------------|-----------------------------------------------|
| `heroItems`           | `8`             | Titles in the banner                          |
| `heroIntervalMs`      | `9000`          | Time on each banner title (ms)                |
| `heroTypes`           | `Movie,Series`  | What the banner features                      |
| `heroMaxRating`       | `"GB-15"`       | Banner titles rated no higher than this (UK 15, US PG-13, TV-14), and rated at all (`""` for any) |
| `heroMinWidth`        | `1800`          | Banner pictures at least this many pixels wide, so they're sharp (`0` for any) |
| `trendingMinRating`   | `7`             | "New and Trending": the newest films and shows rated at least this, newest first (`0` for plain newest) |
| `trendingMaxRating`   | `"GB-15"`       | "New and Trending": age rating no higher than this, and rated at all (`""` for any) |
| `rowSize`             | `16`            | Tiles per row                                 |
| `showEmptyRows`       | `true`          | Keep Continue Watching / Next Up when empty   |
| `showClock`           | `false`         | Clock at the right of the top bar             |
| `showMovieCollections`| `true`          | Movie Collections row under the films row     |
| `replaceLibraryPages` | `true`          | NOW-style Movies / Shows / Music pages        |
| `hideFavourites`      | `true`          | Remove the Favourites link from the top bar   |
| `nowMenu`             | `true`          | NOW-style top menu (search, Home, libraries, cog) |
| `replaceSearch`       | `true`          | NOW-style search page                         |
| `replaceDetails`      | `true`          | NOW-style film and show pages                 |
| `replaceSettings`     | `true`          | The cog opens a NOW-style Settings page       |
| `splash`              | `true`          | Loading screen: plain teal until the first page is ready, then it fades |
| `replaceLogin`        | `true`          | NOW-style sign-in: pick a profile, then a PIN pad |
| `pinLength`           | `4`             | PIN digits (signs in as soon as they're all typed) |
| `ssoProvider`         | `""`            | Provider name in the SSO-Auth plugin (e.g. `pocketid`). Set, the sign-in page goes straight to SSO |
| `ssoLabel`            | `"Single sign-on"` | Name on the SSO button, e.g. `Pocket ID` |
| `ssoAutoRedirect`     | `true`          | With `ssoProvider` set, skip the sign-in page (`false`: only show the button) |
| `ssoHidePassword`     | `true`          | With `ssoProvider` set, the sign-in page shows only the SSO button, no name and password fields |
| `settingsBackdrop`    | `false`         | Settings page background: plain teal (`false`) or the blurred banner picture (`true`) |
| `themeAdmin`          | `true`          | NOW colours (not layout) on the Dashboard and Metadata Manager |
| `checkUpdates`        | `true`          | Say in Settings (and with a dot on the cog) when a JellyNow update is out |
| `addToHomeScreen`     | `true`          | On phones and iPads, offer once to add JellyNow to the home screen ("Not now" waits 30 days) |
| `offlinePage`         | `true`          | With no internet, or the server off, show JellyNow's offline page instead of the browser's error |
| `searchKeyboard`      | `true`          | On-screen keyboard down the left of the search page |
| `showMusicRow`        | `false`         | Music row on the home screen (Music stays in the top menu) |
| `desktopMusic`        | `false`         | Music in the top menu on computers and tablets. Phones always have it |
| `holdToMark`          | `true`          | Press and hold a film, show or episode (right-click on a computer) to mark it watched or unwatched |
| `navNetworks`         | `true`          | Networks in the top menu after Shows, on computers and tablets |
| `showBingeRow`        | `true`          | "Binge Worthy" row under Networks: your top-rated shows with episodes left to watch |
| `bingeMinRating`      | `7.5`           | Lowest rating (out of 10) a show needs for Binge Worthy |
| `nowPlayer`           | `true`          | The video player laid out like NOW's: title band on top, skip back / play / skip on in the middle, a thin teal bar with "time / length" at the bottom |
| `nowMusic`            | `true`          | Music in the JellyNow look: a dark bar with a thin teal line while music plays, and a Now Playing page with the album art beside the song, a blurred-art background and teal controls |
| `showClassicsRow`     | `true`          | "Classics" row under Binge Worthy: well-rated films that came out 20+ years ago |
| `classicsYears`       | `20`            | How many years ago a film must have come out to count as a classic |
| `classicsMinRating`   | `7`             | Lowest rating (out of 10) a film needs for Classics |
| `showContinueRow`     | `false`         | Separate Continue Watching row                |
| `nextUpDays`          | `365`           | Next Up row and page only count shows watched in this many days, like Jellyfin's own row (`0` = no limit) |
| `continueInNextUp`    | `true`          | Next Up row and page start with what you're part-way through (with time left), then the next episodes |
| `nextUpMidway`        | `3`             | Home Next Up row: most part-watched titles shown |
| `nextUpEpisodes`      | `5`             | Home Next Up row: most next episodes shown |
| `nextUpPageMidway`    | `4`             | Next Up page: most part-watched titles shown |
| `nextUpPageTotal`     | `10`            | Next Up page: most titles in all; next episodes fill whatever the part-watched ones leave |
| `showNetworks`        | `true`          | Networks row under Shows                      |
| `networks`            | (9 networks)    | Which networks, in what order, and their names |
| `replaceJellyfinRows` | `true`          | Hide Jellyfin's own home rows (My Media etc.) |
| `refreshAfterMs`      | `60000`         | Home appears instantly when you come back, and reloads in the background if older than this |

Colours are at the top of `jellynow.css` (`--now-bg`, `--now-focus` and so
on).

To use only the theme, delete `jellynow.js`. To use only the home screen,
delete `jellynow.css`. Restart Jellyfin after either.

## Filling the Movie Collections row

Jellyfin can group films into their official collections (*Jurassic World*,
*Toy Story*…) by itself, no plugin needed:

1. **Dashboard → Libraries → Movies → Manage library**, tick **Automatically
   add to collection**, and save.
2. On the Movies library, **⋮ → Refresh metadata → Replace all metadata**
   (leave "Replace existing images" unticked) so existing films are checked.

You can also make your own: on any film, **⋮ → Add to collection**.

## Updating

Run the install command again. It replaces the files and restarts Jellyfin,
and keeps your `jellynow.json`.

## Uninstall

```bash
curl -fsSL https://raw.githubusercontent.com/michaeln64/JellyNow/main/uninstall.sh | bash
```

or `bash uninstall.sh` from a downloaded copy. It leaves your `jellynow.json`
in case you reinstall. Any volume lines you added can
stay; they do nothing once the files are gone.

## Where it shows

Jellyfin's web interface and apps built on it: browsers, Jellyfin Media
Player, and the Android and iOS apps. Native TV apps such as Swiftfin, Android
TV, Roku and Tizen draw their own screens and aren't affected.

## How it works

LinuxServer images run any script in `/custom-cont-init.d` when the container
starts. `90-jellynow.sh` copies `jellynow.js` and `jellynow.css` (from
`/custom-web` or `/config/jellynow`) into Jellyfin's web folder and adds one
`<link>` and one `<script>` line to `index.html`. Jellyfin updates replace the
web folder, so the script redoes this on every start.
