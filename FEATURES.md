# JellyNow features

Everything JellyNow adds to Jellyfin's web interface (Jellyfin 12, Modern
layout). Each feature can be switched off in `jellynow.json`; see the
Settings table in the [README](README.md). The last section explains how it's
built, for anyone making something similar.

## Home screen

- **Wide tiles** (the first row, Next Up, Movie Collections): the title in a
  teal label on the picture, like the banner's studio label, with the year or
  time left under it. Next Up shows just the show's name and is a little
  bigger than the other rows. (Phones keep a title strip under the picture.)

- **Rotating banner:** random films and shows with a studio label, the title
  in thin capitals, genre, seasons or running time, year, age rating and a
  short description. It changes every 9 seconds, and selecting it opens the
  title.
- **Home / New and Trending tabs:** big 16:9 tiles of your newest films and
  shows. The first one is a NOW-style **Continue Watching** card (slightly
  squarer, 5:4) for what you watched last, showing the time left.
- **Next Up** opens with a "View All" tile. Titles you're part-way through
  come first, with time left, then the next episodes. Like Jellyfin's own row,
  it only counts shows watched in the last year (`nextUpDays`).
- **A row for each library:**
  - films and shows as portrait posters;
  - music as square covers (off by default).
- **Movie Collections** row under the films.
- **Networks** row under the shows: Netflix, Apple TV, HBO, FOX, Paramount+,
  Prime Video, Hulu, CBS and Disney+.
  - Each tile shows the network's logo in white over the picture of its newest
    show.
  - The list, the order and the names each network goes by can all be
    changed.
- **Binge Worthy:** your top-rated shows with episodes still to watch, with
  a View All page.
- **Classics:** well-rated films that came out 20 or more years ago,
  best first, with a View All page.
- **Any library setup:** each Movies, Shows and Music library gets its own
  row. Movie Collections, Networks, Binge Worthy and Classics appear once,
  after the last library of their kind, and their pages cover every library.
- **Instant start:** the home screen is kept on the device, so it appears at
  once and then refreshes quietly in the background.

## Top menu

- **Font:** the whole site uses **Figtree**, a free font close to the NOW
  app's own. The page you're on is picked out in bold Light Teal.

- Your server name as a bold wordmark, then **Search, Home, your libraries
  and a settings cog**, centred like NOW. A thin underline marks the page
  you're on.
- A **teal dot on the cog** means a JellyNow update is out.
- Hidden on admin pages, where Jellyfin's own menu stays.
- **Phones** get a layout like the NOW app instead of Jellyfin's top bar:
  - your server name in the middle and the cog on the right, with a back
    arrow on the left on pages below the main ones;
  - a row of tabs under it (Home and your libraries) on Home and the library
    pages, with a white bar under the one you're on;
  - **Home, Search and Next Up** along the bottom;
  - the tab row is centred;
  - on Home, the Continue Watching card has a full-width row to itself
    (short enough that the next row still shows), and the other rows have a
    heading with **View All** on the right instead of a label tile;
  - wide tiles (New and Trending, Next Up, Collections) carry their title in
    a dark-teal strip under the picture, like the Continue Watching card;
  - title pages put the picture across the top, then one line of details,
    a full-width **Play / Resume**, the other actions as a centred row of
    icons with labels, and a three-line description (tap for the rest);
  - **AirPlay** on iPhone and iPad (Cast on Android), and Party, stay with the
    other icons on title pages;
  - pop-up menus are square, teal-black and teal-highlighted.

## Browse pages (Movies, Shows, Music)

- A poster grid on the left with a "1 of 558" counter. On the right are the
  selected title's backdrop and details: stars, year, running time or seasons,
  age rating and description.
- **Sorts:**
  - Films and shows: Recently Added, A–Z, Top Rated.
  - Music: Artists A–Z (opens here), Albums A–Z, Recently Added, three
    square tiles a row. Artists A–Z shows the artists themselves, with their
    picture and name.
- **View All pages** in the same style:
  - Next Up and Networks as big wide pictures;
  - Movie Collections as posters, with its own sorts;
  - each network's shows.
- **Smooth loading:** the page appears in one go rather than piece by piece,
  posters fade in, and the backdrop cross-fades between titles.

## Title pages

- **Films:**
  - a full-screen backdrop with the title's logo;
  - stars, year, running time, genres and age rating;
  - picture and sound badges: 4K, HD, HDR, Dolby Vision, 5.1, 7.1, Subtitles;
  - the description, cast and director;
  - a white **Play / Resume** button (with time left), then **Start over**,
    **Trailer** and **Mark watched** as icons with small labels beside it;
  - **Cast** and **More Like This** rows.
- **Shows:**
  - **Play S1:E3** for the next episode;
  - season tabs and episode cards with pictures, progress bars and synopses
    (select one to play it).
- **Episodes:**
  - the show's logo with "S1:E3 · title";
  - Resume, Start over, Mark watched and Go to show;
  - the rest of the season, with this episode marked.
- **Albums:**
  - the cover over a blurred copy of itself;
  - the artist (a link to their page), year, tracks, length and genres;
  - **Play / Shuffle / Instant Mix**;
  - a track list (select a track to play from there);
  - **More by** the same artist.
- **Artists:**
  - their round photo over their backdrop;
  - album count, genres and biography;
  - Play, Shuffle and Instant Mix, then their albums.
- **Collections:**
  - the collection's backdrop, or its newest film's if it has none;
  - the number of films and the years they span;
  - Play, Shuffle and Mark watched;
  - every film as a poster, oldest first.
- **AirPlay** on Apple devices, **Cast** to Google devices where Chromecast
  works (Chrome, Edge, Android), and **Party** (SyncPlay, to watch together)
  are icons beside Play,
  not in the top bar.
- **Fast:**
  - a page starts loading, backdrop included, as soon as its tile is pointed
    at or selected;
  - the last four pages are kept, so Back is instant and returns to the same
    place and tile;
  - after playback, the resume time and watched state update.
- People keep Jellyfin's own page.

## Video player

Laid out like the NOW player:

- **Top band** (solid Night): your server's name as a wordmark, and under it
  the title ("Show S1, Ep 1 Title" for episodes) with its age rating and a
  CC badge when there are subtitles. Volume, subtitles, audio, settings,
  picture-in-picture and full screen sit on the right.
- **Middle:** skip back, a big play/pause, skip forward. The skip icons show
  how far they jump (10s back and 30s on by default, from your settings).
- **Bottom band** (solid Night): a thin teal progress bar with a white dot,
  and the time as **"0:18 / 51:16"** under it.
- **Subtitles and audio together:** one button opens a panel with both,
  side by side: Off and each subtitle track, and each audio track, named by
  language (or the track's own name, like a commentary). What's on now is
  teal; one press switches.
- The settings menu and the "Up Next" card match.
- **AirPlay** on iPhone, iPad and Mac Safari, **Cast** where Chromecast
  works (Chrome, Edge, Android). No SyncPlay in the player.
- They're Jellyfin's own buttons, moved into place, so everything keeps
  working, keyboards and remotes included.

## Music player

- **Phones only for now:** Music is in the phone tab row, but not in the top
  menu on computers and tablets while it's being polished (turn it on with
  `desktopMusic`).
- **Music bar** (shows at the bottom while music plays): solid Night, a thin
  teal progress line along its top edge, rounded album art, and one light teal
  play/pause between previous and next. On phones it sits just above the tab
  bar and keeps only play/pause and the menu. Pages stop above it, so nothing
  sits underneath.
- **Now Playing page:** the album art on the left with the song beside it
  (big white title, the artist in light teal, the album dimmer), the art
  blurred behind the whole page, a teal progress bar, a light teal play/pause
  and dark teal previous/next. The queue below has rounded rows, and the song
  playing now is dark teal with teal text. On phones the art sits on top.

## Mark as watched

- **Press and hold** any film, show or episode tile (right-click on a
  computer): a small menu says **Mark as watched** or **Mark as unwatched**,
  whichever fits. It works on the home screen, library pages, search and a
  show's episode list, and the tile updates straight away.

## Search

- A search box with an **on-screen keyboard** (letters, numbers, Space,
  delete, Clear) for remotes. Typing on a keyboard works too.
- Results in rows: Movies, Shows, Episodes, Collections, People, Albums and
  Artists, each with a count.
- Coming back to search keeps your words and results.

## Settings

- A NOW-style page behind the cog with your picture and name. Then:
  - Profile, Quick Connect, and on phones Remote Control;
  - Playback, Subtitles, Display, Home, Controls;
  - for admins, Dashboard and Metadata Manager;
  - **Family safe** (on by default): the banner and New and Trending only
    show titles rated 15 or under. Each person can turn it off for
    themselves; it follows them to every device;
  - Updates;
  - Sign Out, which asks you to press it twice.
- Choosing a setting opens Jellyfin's own form **on the right, beside the
  list**, restyled to match. Everything saves exactly as before.
- **Other users' settings:** in the Dashboard, an admin's "Edit this user's
  profile, image and personal preferences" opens the same NOW-style page for
  that user: their picture and name, Profile (picture and password),
  Playback, Subtitles, Display, Home, Controls, and a way back to them in the
  Dashboard. The cog still opens your own.
- **Calm:** before a setting is chosen, pointing at one shows its name and
  description on the right. Once a form is open nothing covers it, and the
  list stays still when you switch settings.
- **Display** hides the options that would undo JellyNow or no longer do
  anything:
  - Display mode, Theme, Custom CSS, Disable server CSS and Dashboard theme;
  - Details Banner, Library page size and Backdrops.
- **Updates** shows:
  - the installed version;
  - whether GitHub has a newer one (checked at most every 2 minutes);
  - what changed;
  - the one-line update command, with a Copy button.
- The background is plain teal, or optionally the blurred banner picture.

## Sign-in

- **"Who's watching?"** with everyone's picture. Then a **PIN pad** that
  works with touch, keyboard or remote.
- The PIN is the account's own Jellyfin password set to digits, so nothing
  changes on the server.
- **Use password instead**, **Other user** and **Quick Connect** are styled
  to match.
- `#/login?jn=0` always opens Jellyfin's own sign-in page.
- **Single sign-on** (with the SSO-Auth plugin): set `ssoProvider` and the
  sign-in page goes straight to your login provider, such as Pocket ID, and
  back in as your own profile. A **Sign in with …** button stays on the page.
  - It redirects at most once a minute per tab, so a failed SSO sign-in
    stops on the page instead of looping.
  - After **Sign Out** it waits for the button, so you stay signed out.
  - The sign-in page then shows only that button (and Quick Connect), with
    no name and password fields. `ssoHidePassword: false` brings them back,
    and `#/login?jn=0` always opens Jellyfin's own page.
  - Hide users from the login screen in Jellyfin so no profiles are listed.

## Remote control and keyboard

- **Arrow keys and remotes** move between tiles and buttons on every NOW page:
  - up and down go row by row, left and right along a row;
  - Up from the top reaches the menu, and OK opens.
- **Back** returns to the tile you were on. On a keyboard, **Backspace or
  Escape** goes back from title, browse and settings pages. Search and
  sign-in keep those keys for typing.
- On Settings, Right moves from the list into the open form and Left moves
  back.
- A teal focus outline shows what's selected.

## Admin pages

- The Dashboard and Metadata Manager keep Jellyfin's layout but get NOW
  colours: the teal-black background and teal accents.

## Look and loading

- Teal-black theme, a teal focus outline, white Play buttons and quieter row
  titles. Colours are variables at the top of `jellynow.css`.
- A **plain teal loading screen** that fades out once the first page is
  ready.
- Pictures are WebP where possible and only load as they come into view.
- Removes the Abyss Spotlight banner if it's installed.

## App icon

- **Add to Home Screen** (iPhone, iPad, Android) is named **JellyNow**, and it
  and the browser tab use the **JellyNow logo**: a white jellyfish in a teal
  jelly blob, on Night (the app's near-black). Logo files, colour codes and type are in
  [`branding/`](branding/).
- JellyNow ships its own small `manifest.json` (Android) and app icon line
  (iPhone). Jellyfin's own icon lines are switched off, not deleted, and come
  back on uninstall. `JELLYNOW_NO_ICONS=1` on the install command keeps
  Jellyfin's icons.
- **"Add to Home Screen" offer:** on a phone or iPad in the browser, Home
  offers once to add JellyNow to the home screen. Android's Chrome adds it in
  one tap; on iPhone and iPad (which can't be prompted by a page) it shows
  the two taps, Share then Add to Home Screen. "Not now" waits 30 days, and
  it never shows once added or in the Jellyfin apps. `addToHomeScreen` turns
  it off.
- **Offline page:** with no internet, or the server switched off, JellyNow
  (in the browser or from the home screen) shows its own page, with the jelly
  logo, "You're offline" and a **Try again** button, instead of the browser's
  error. It reloads by itself when the connection is back. A tiny service
  worker does this and only steps in when a page can't load; nothing else is
  cached. `offlinePage` turns it off.
- **Start-up page:** while the server boots, Jellyfin's "still starting"
  page shows the jelly logo and **JellyNow** on Night with a teal spinner.
  Its messages ("Jellyfin is still starting…") stay as they are. Jellyfin's original is kept beside it and put back on
  uninstall; `JELLYNOW_NO_STARTUP=1` on the install command leaves it alone.

## Install and updates

- **One-command install** on LinuxServer Jellyfin images. It finds your
  folders, keeps your `jellynow.json` and restarts Jellyfin.
- A startup script puts JellyNow back after every Jellyfin update.
- The installer records the installed version, which the Updates panel uses.
- A one-command uninstall.

## How it's built (for other projects)

- **No plugins and no server changes.** It's one CSS file and one script,
  added to Jellyfin's `index.html` by a LinuxServer
  `/custom-cont-init.d` startup script.
- **Overlays rather than rewrites.** Each NOW page is a fixed layer drawn
  over Jellyfin's own page, which stays underneath, hidden. Jellyfin's
  routing, player and settings keep working untouched.
- **Actions press Jellyfin's own buttons.** Play, Shuffle, Trailer, Cast and
  the rest find the matching button on the hidden Jellyfin page for that item
  and click it. Playback, queues and SyncPlay therefore behave exactly as
  Jellyfin intends.
- **Data comes from the signed-in user's API session** (`ApiClient`), so
  each user sees only their own libraries and progress.
- **Watches the page cheaply:** a MutationObserver that is throttled to
  120 ms and paused while the tab is in the background, plus route checks on
  hash changes.
- **Spatial navigation:** arrow keys move to the nearest focusable element
  in that direction, within the current page area.
- **Settings are cached** in `localStorage` so the first screen doesn't wait
  for `jellynow.json`.
