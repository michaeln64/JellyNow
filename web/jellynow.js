/* =====================================================================
   NOW-style home screen for Jellyfin
   ---------------------------------------------------------------------
   Replaces the home tab with a NOW-like layout:
     - big banner with thin capital title, genres, seasons, year, rating
       and a short description, rotating through random titles
     - wide (16:9) tiles with the title written inside
     - "Home / New and Trending" row overlapping the banner
     - "Continue Watching" and "Next Up" rows that start with a label tile
     - "Recently added" rows for each of your libraries
   Everything comes from your own Jellyfin server, using the session
   that's already signed in, and respects each user's library access.
   No plugins. Settings are in CONFIG below.
   ===================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    heroItems: 8,              // titles rotating in the banner
    heroIntervalMs: 9000,      // time on each banner title
    heroTypes: 'Movie,Series',
    rowSize: 16,               // tiles per row
    showEmptyRows: true,       // keep Continue Watching / Next Up visible when empty
    showClock: true,           // clock at the right of the top bar, like NOW
    showMovieCollections: true,// "Movie Collections" row under the films row
    replaceJellyfinRows: true  // hide Jellyfin's own home rows (My Media etc.)
  };

  var ID = 'now-home';
  var S = { hero: [], heroIndex: 0, timer: null, paused: false, building: false, builtFor: null };

  /* ------------------------------------------------------------------ */
  /* styles                                                             */
  /* ------------------------------------------------------------------ */
  function addStyles() {
    if (document.getElementById(ID + '-style')) return;
    var bg = 'var(--now-bg,#0b1315)';
    var css = `
#${ID}{position:relative;margin:0;padding:0;color:#fff;}
/* banner */
#${ID} .nh-hero{position:relative;height:64vh;min-height:380px;max-height:780px;cursor:pointer;}
#${ID} .nh-slide{position:absolute;inset:0;opacity:0;visibility:hidden;pointer-events:none;
  transition:opacity 1s ease,visibility 0s linear 1s;}
#${ID} .nh-slide.is-active{opacity:1;visibility:visible;pointer-events:auto;transition:opacity 1s ease;}
#${ID} .nh-bg{position:absolute;inset:0;background-size:cover;background-position:center 15%;}
#${ID} .nh-slide::after{content:"";position:absolute;inset:0;background:
  linear-gradient(90deg,${bg} 0%,rgba(11,19,21,.8) 22%,rgba(11,19,21,0) 55%),
  linear-gradient(0deg,${bg} 0%,rgba(11,19,21,.55) 30%,rgba(11,19,21,0) 55%),
  linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 18%);}
#${ID} .nh-info{position:absolute;left:3.3%;top:17%;width:min(40%,620px);z-index:2;}
#${ID} .nh-kicker{display:inline-block;font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;
  color:#fff;background:var(--now-focus,#19a7a3);padding:.15em .45em;border-radius:2px;margin-bottom:.6em;}
#${ID} .nh-title{font-weight:300;font-size:clamp(2.2rem,4.6vw,4rem);line-height:1;letter-spacing:.02em;
  text-transform:uppercase;margin:0 0 .3em 0;color:#fff;}
#${ID} .nh-meta{display:flex;flex-wrap:wrap;align-items:center;gap:.5em;font-size:.88rem;color:rgba(255,255,255,.8);margin-bottom:.55em;}
#${ID} .nh-badge{border:1px solid rgba(255,255,255,.6);border-radius:2px;padding:0 .3em;font-size:.72rem;line-height:1.35;}
#${ID} .nh-overview{font-size:.92rem;line-height:1.4;color:rgba(255,255,255,.85);margin:0;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
/* rows */
#${ID} .nh-rows{position:relative;z-index:3;margin-top:-22vh;padding:0 0 3em 3.3%;}
#${ID} .nh-row{margin-bottom:1.6em;}
#${ID} .nh-rowhead{display:flex;gap:1.1em;font-size:1.05rem;font-weight:500;margin:0 0 .55em 0;}
#${ID} .nh-rowhead span{color:rgba(255,255,255,.55);}
#${ID} .nh-rowhead span.is-on{color:#fff;}
#${ID} .nh-track{display:flex;gap:10px;overflow-x:auto;overflow-y:visible;scroll-behavior:smooth;
  padding:4px 3.3% 6px 4px;margin-left:-4px;scrollbar-width:none;}
#${ID} .nh-track::-webkit-scrollbar{display:none;}
#${ID} .nh-tile{position:relative;flex:0 0 auto;width:clamp(180px,17.5vw,300px);aspect-ratio:16/9;border-radius:2px;
  overflow:hidden;background:#1b282c center/cover no-repeat;color:#fff;text-decoration:none;outline:none;}
#${ID} .nh-tile::before{content:"";position:absolute;inset:0;z-index:3;border:3px solid transparent;border-radius:2px;
  pointer-events:none;transition:border-color .15s;}
#${ID} .nh-tile:hover::before,#${ID} .nh-tile:focus-visible::before{border-color:var(--now-focus,#19a7a3);}
#${ID} .nh-tile::after{content:"";position:absolute;left:0;right:0;bottom:0;height:55%;
  background:linear-gradient(0deg,rgba(0,0,0,.85),rgba(0,0,0,0));z-index:1;}
#${ID} .nh-tile .nh-t{position:absolute;left:.65em;right:.65em;bottom:.55em;z-index:2;}
#${ID} .nh-tile .nh-t b{display:block;font-size:.88rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
#${ID} .nh-tile .nh-t i{display:block;font-style:normal;font-size:.74rem;color:rgba(255,255,255,.75);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
#${ID} .nh-tile .nh-prog{position:absolute;left:0;bottom:0;height:3px;background:var(--now-focus,#19a7a3);z-index:2;}
#${ID} .nh-label{flex:0 0 auto;width:clamp(120px,9vw,170px);aspect-ratio:auto;display:flex;flex-direction:column;
  justify-content:center;padding:0 1em;background:rgba(27,40,44,.85);border-radius:2px;color:#fff;text-decoration:none;}
#${ID} .nh-label small{font-size:.72rem;color:rgba(255,255,255,.6);margin-bottom:.25em;}
#${ID} .nh-label strong{font-size:1rem;font-weight:500;line-height:1.2;}
#${ID} .nh-label:hover,#${ID} .nh-label:focus-visible{outline:3px solid var(--now-focus,#19a7a3);outline-offset:-3px;}
/* first row: big wide tiles */
#${ID} .nh-row--big .nh-tile{width:clamp(300px,31vw,560px);}
#${ID} .nh-row--big .nh-tile .nh-t b{font-size:1.02rem;}
#${ID} .nh-row--big .nh-tile .nh-t i{font-size:.8rem;}
/* "what you're watching" card: picture on top, details panel below */
#${ID} .nh-feature{display:flex;flex-direction:column;aspect-ratio:auto;background:#122226;
  width:calc(clamp(300px,31vw,560px) * .6);height:calc(clamp(300px,31vw,560px) * 9 / 16);}
#${ID} .nh-feature::after{display:none;}
#${ID} .nh-feature .nh-fimg{position:relative;flex:0 0 58%;background:#1b282c center/cover no-repeat;}
#${ID} .nh-feature .nh-fprog{position:absolute;left:0;bottom:0;height:3px;background:#fff;}
#${ID} .nh-feature .nh-fpanel{display:flex;flex-direction:column;gap:.2em;padding:.65em .85em;min-width:0;}
#${ID} .nh-feature .nh-fpanel small{font-size:.8rem;color:rgba(255,255,255,.65);}
#${ID} .nh-feature .nh-fpanel strong{font-size:1rem;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
#${ID} .nh-feature .nh-fpanel span{font-size:.8rem;color:rgba(255,255,255,.65);}
/* film rows: portrait posters, no text on top (the poster has the title) */
#${ID} .nh-row--poster .nh-tile{aspect-ratio:2/3;width:clamp(130px,12.5vw,220px);}
#${ID} .nh-row--poster .nh-tile:not(.nh-sq) .nh-t,
#${ID} .nh-row--poster .nh-tile:not(.nh-sq)::after{display:none;}
/* empty placeholder in a poster row: poster height, wider for the text */
#${ID} .nh-row--poster .nh-tile.nh-empty{aspect-ratio:auto;width:clamp(260px,30vw,460px);
  height:calc(clamp(130px,12.5vw,220px) * 3 / 2);}
/* label tiles: text at the top like NOW, with a faint "..." at the bottom */
#${ID} .nh-label{justify-content:flex-start;padding:1em;position:relative;}
#${ID} .nh-label::after{content:"\\2026";position:absolute;right:.8em;bottom:.3em;color:rgba(255,255,255,.35);letter-spacing:.1em;}
/* top bar turns solid once you scroll (also in jellynow.css; repeated here
   so it works even while a browser still has an older theme cached) */
html[data-theme="dark"] header.MuiAppBar-root.MuiAppBar-colorDefault{background:rgba(11,19,21,.97) !important;}
/* clock in the top bar */
.nh-clock{margin-left:1.1em;font-size:1.05rem;font-weight:500;color:#fff;white-space:nowrap;align-self:center;}
@media (max-width:700px){.nh-clock{display:none;}}
/* music: square album tiles, same height as the wide ones */
#${ID} .nh-tile.nh-sq{aspect-ratio:1/1;width:calc(clamp(180px,17.5vw,300px) * 9 / 16);}
#${ID} .nh-tile.nh-sq .nh-t b{font-size:.8rem;}
#${ID} .nh-tile.nh-sq .nh-t i{font-size:.7rem;}
#${ID} .nh-empty{display:flex;align-items:center;padding:0 1.2em;width:clamp(260px,30vw,460px);
  aspect-ratio:auto;height:calc(clamp(180px,17.5vw,300px) * 9 / 16);
  background:rgba(27,40,44,.45);border:1px dashed rgba(255,255,255,.18);color:rgba(255,255,255,.6);font-size:.85rem;line-height:1.35;}
#${ID} .nh-empty::after,#${ID} .nh-empty::before{display:none;}
/* banner runs up behind the top bar, like NOW */
#${ID} .nh-hero{margin-top:-56px;height:calc(64vh + 56px);}
/* "DingleBongle" (first top-bar link) becomes a bold wordmark like the NOW logo */
header.MuiAppBar-root .MuiToolbar-root > .MuiStack-root:first-of-type > a:first-child{
  font-weight:800 !important;font-size:1.45rem !important;letter-spacing:-.02em;color:#fff !important;margin-right:.8em;}
header.MuiAppBar-root .MuiToolbar-root > .MuiStack-root:first-of-type > a:first-child::after{display:none !important;}
/* page tweaks while the NOW home is showing */
#homeTab.now-home-active{padding-top:0 !important;}
#homeTab.now-home-active.now-home-replace > .sections{display:none !important;}
#homeTab.now-home-active > .sections{position:relative;z-index:3;}
.featurediframe,#abyss-spotlight-backdrop{display:none !important;}
@media (max-width:700px){
  #${ID} .nh-hero{height:56vh;}
  #${ID} .nh-info{width:88%;top:auto;bottom:24vh;}
  #${ID} .nh-rows{margin-top:-16vh;}
  #${ID} .nh-tile{width:62vw;}
  #${ID} .nh-tile.nh-sq{width:calc(62vw * 9 / 16);}
  #${ID} .nh-empty{height:calc(62vw * 9 / 16);}
}`;
    var s = document.createElement('style');
    s.id = ID + '-style';
    s.textContent = css;
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------------------ */
  /* helpers                                                            */
  /* ------------------------------------------------------------------ */
  function api() { return window.ApiClient; }
  function uid() { return api() && api().getCurrentUserId(); }

  function get(path, params) {
    var a = api();
    return a.getJSON(a.getUrl(path, params || {}));
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function img(id, type, tag, w) {
    return api().getScaledImageUrl(id, { type: type, tag: tag, maxWidth: w, quality: 85 });
  }

  /* best wide (16:9) picture for a tile */
  function wideImage(item) {
    var t = item.ImageTags || {};
    if (item.Type === 'Episode' && t.Primary) return img(item.Id, 'Primary', t.Primary, 480);
    if (t.Thumb) return img(item.Id, 'Thumb', t.Thumb, 480);
    if (item.ParentThumbItemId && item.ParentThumbImageTag) return img(item.ParentThumbItemId, 'Thumb', item.ParentThumbImageTag, 480);
    if ((item.BackdropImageTags || []).length) return img(item.Id, 'Backdrop', item.BackdropImageTags[0], 480);
    if (item.ParentBackdropItemId && (item.ParentBackdropImageTags || []).length)
      return img(item.ParentBackdropItemId, 'Backdrop', item.ParentBackdropImageTags[0], 480);
    if (t.Primary) return img(item.Id, 'Primary', t.Primary, 480);
    return null;
  }

  function detailsHash(item) {
    return '#/details?id=' + encodeURIComponent(item.Id) + '&serverId=' + encodeURIComponent(api().serverId());
  }

  function runtime(ticks) {
    var m = Math.round(ticks / 600000000);
    return Math.floor(m / 60) ? Math.floor(m / 60) + 'h ' + (m % 60) + 'm' : m + 'm';
  }

  var FIELDS = 'Overview,Genres,OfficialRating,ProductionYear,ChildCount,RunTimeTicks,PrimaryImageAspectRatio,Studios';
  var IMAGES = 'Primary,Backdrop,Thumb';

  /* ------------------------------------------------------------------ */
  /* banner                                                             */
  /* ------------------------------------------------------------------ */
  function heroSlide(item) {
    var s = el('div', 'nh-slide');
    var b = el('div', 'nh-bg');
    var tag = (item.BackdropImageTags || [])[0];
    if (tag) b.style.backgroundImage = 'url("' + img(item.Id, 'Backdrop', tag, 1920) + '")';
    s.appendChild(b);

    var info = el('div', 'nh-info');
    var studio = (item.Studios || [])[0];
    if (studio && studio.Name) info.appendChild(el('span', 'nh-kicker', studio.Name));
    else info.appendChild(el('div'));
    info.appendChild(el('h2', 'nh-title', item.Name));

    var meta = el('div', 'nh-meta');
    var bits = [];
    if ((item.Genres || [])[0]) bits.push(item.Genres[0]);
    if (item.Type === 'Series' && item.ChildCount) bits.push(item.ChildCount + (item.ChildCount === 1 ? ' Season' : ' Seasons'));
    else if (item.RunTimeTicks) bits.push(runtime(item.RunTimeTicks));
    if (item.ProductionYear) bits.push(String(item.ProductionYear));
    bits.forEach(function (x, i) { if (i) meta.appendChild(el('span', null, '•')); meta.appendChild(el('span', null, x)); });
    if (item.OfficialRating) meta.appendChild(el('span', 'nh-badge', item.OfficialRating));
    info.appendChild(meta);
    if (item.Overview) info.appendChild(el('p', 'nh-overview', item.Overview));
    s.appendChild(info);

    s.addEventListener('click', function () { location.hash = detailsHash(item); });
    return s;
  }

  function showHero(i) {
    var root = document.getElementById(ID);
    if (!root || !S.hero.length) return;
    S.heroIndex = (i + S.hero.length) % S.hero.length;
    root.querySelectorAll('.nh-slide').forEach(function (s, n) { s.classList.toggle('is-active', n === S.heroIndex); });
  }

  /* ------------------------------------------------------------------ */
  /* rows                                                               */
  /* ------------------------------------------------------------------ */
  var SQUARE = { MusicAlbum: 1, Audio: 1, MusicArtist: 1, Playlist: 1 };

  /* square picture for music: the album cover */
  function squareImage(item) {
    var t = item.ImageTags || {};
    if (t.Primary) return img(item.Id, 'Primary', t.Primary, 400);
    if (item.AlbumId && item.AlbumPrimaryImageTag) return img(item.AlbumId, 'Primary', item.AlbumPrimaryImageTag, 400);
    return null;
  }

  function posterImage(item) {
    var t = item.ImageTags || {};
    if (t.Primary) return img(item.Id, 'Primary', t.Primary, 360);
    if (item.SeriesId && item.SeriesPrimaryImageTag) return img(item.SeriesId, 'Primary', item.SeriesPrimaryImageTag, 360);
    return null;
  }

  function tile(item, size) {
    var square = !!SQUARE[item.Type];
    var poster = size === 'poster' && !square;
    var a = el('a', square ? 'nh-tile nh-sq' : 'nh-tile');
    a.href = detailsHash(item);
    var pic = square ? squareImage(item) : poster ? (posterImage(item) || wideImage(item)) : wideImage(item);
    if (pic) a.style.backgroundImage = 'url("' + pic + '")';
    var t = el('div', 'nh-t');
    if (item.Type === 'MusicAlbum' || item.Type === 'Audio') {
      t.appendChild(el('b', null, item.Type === 'Audio' ? (item.Album || item.Name) : item.Name));
      var artist = item.AlbumArtist || (item.Artists || [])[0];
      if (artist) t.appendChild(el('i', null, artist));
    } else if (item.Type === 'BoxSet') {
      t.appendChild(el('b', null, item.Name));
      if (item.ChildCount) t.appendChild(el('i', null, item.ChildCount + (item.ChildCount === 1 ? ' title' : ' titles')));
    } else if (item.Type === 'Episode') {
      t.appendChild(el('b', null, item.SeriesName || item.Name));
      var ep = (item.ParentIndexNumber != null ? 'S' + item.ParentIndexNumber + ':' : '') +
               (item.IndexNumber != null ? 'E' + item.IndexNumber + ' ' : '') + (item.Name || '');
      t.appendChild(el('i', null, ep.trim()));
    } else {
      t.appendChild(el('b', null, item.Name));
      var sub = [];
      if (item.ProductionYear) sub.push(item.ProductionYear);
      if ((item.Genres || [])[0]) sub.push(item.Genres[0]);
      if (sub.length) t.appendChild(el('i', null, sub.join(' • ')));
    }
    a.appendChild(t);
    var pct = item.UserData && item.UserData.PlayedPercentage;
    if (pct) { var p = el('div', 'nh-prog'); p.style.width = Math.min(100, pct) + '%'; a.appendChild(p); }
    a.title = item.Name;
    return a;
  }

  function emptyTile(text) {
    var d = el('div', 'nh-tile nh-empty');
    d.appendChild(el('span', null, text));
    return d;
  }

  /* NOW-style "what you're watching" card: picture on top, details below */
  function featureTile(item) {
    var a = el('a', 'nh-tile nh-feature');
    a.href = detailsHash(item);
    var pic = el('div', 'nh-fimg');
    var src = wideImage(item);
    if (src) pic.style.backgroundImage = 'url("' + src + '")';
    var pct = item.UserData && item.UserData.PlayedPercentage;
    if (pct) { var p = el('div', 'nh-fprog'); p.style.width = Math.min(100, pct) + '%'; pic.appendChild(p); }
    a.appendChild(pic);
    var panel = el('div', 'nh-fpanel');
    panel.appendChild(el('small', null, item.Type === 'Episode' ? 'Continue Watching TV' : 'Continue Watching'));
    panel.appendChild(el('strong', null, item.Type === 'Episode' ? (item.SeriesName || item.Name) : item.Name));
    var ud = item.UserData || {};
    if (item.RunTimeTicks && ud.PlaybackPositionTicks) {
      var left = Math.max(1, Math.round((item.RunTimeTicks - ud.PlaybackPositionTicks) / 600000000));
      panel.appendChild(el('span', null, left >= 60
        ? Math.floor(left / 60) + 'h ' + (left % 60) + 'm left'
        : left + (left === 1 ? ' min left' : ' mins left')));
    }
    a.appendChild(panel);
    a.title = item.Name;
    return a;
  }

  /* opts.size: 'big' (large wide tiles), 'poster' (portrait posters), or none
     opts.feature: an item shown first as a "Continue Watching" card */
  function row(headParts, items, labelTile, opts) {
    opts = opts || {};
    var empty = !items || !items.length;
    if (empty && !opts.feature && !(labelTile && labelTile.emptyText && CONFIG.showEmptyRows)) return null;
    var r = el('section', 'nh-row' + (opts.size ? ' nh-row--' + opts.size : ''));
    if (headParts) {
      var h = el('div', 'nh-rowhead');
      headParts.forEach(function (p, i) { h.appendChild(el('span', i === 0 ? 'is-on' : null, p)); });
      r.appendChild(h);
    }
    var track = el('div', 'nh-track');
    if (labelTile) {
      var l = el('a', 'nh-label');
      l.href = labelTile.href || '#';
      l.appendChild(el('small', null, 'View All'));
      l.appendChild(el('strong', null, labelTile.text));
      track.appendChild(l);
    }
    if (opts.feature) track.appendChild(featureTile(opts.feature));
    if (empty) { if (labelTile && labelTile.emptyText) track.appendChild(emptyTile(labelTile.emptyText)); }
    else items.forEach(function (it) { track.appendChild(tile(it, opts.size)); });
    r.appendChild(track);
    return r;
  }

  /* ------------------------------------------------------------------ */
  /* data                                                               */
  /* ------------------------------------------------------------------ */
  function loadAll(userId) {
    var common = { Fields: FIELDS, EnableImageTypes: IMAGES, ImageTypeLimit: 1 };
    var hero = get('Users/' + userId + '/Items', Object.assign({
      IncludeItemTypes: CONFIG.heroTypes, Recursive: true, SortBy: 'Random', HasBackdrop: true,
      Limit: CONFIG.heroItems
    }, common, { ImageTypeLimit: 1, EnableImageTypes: 'Backdrop' }));
    var latest = get('Users/' + userId + '/Items/Latest', Object.assign({
      IncludeItemTypes: 'Movie,Series', Limit: CONFIG.rowSize, GroupItems: true
    }, common));
    var resumeMovies = get('Users/' + userId + '/Items/Resume', Object.assign({
      Limit: CONFIG.rowSize, MediaTypes: 'Video', IncludeItemTypes: 'Movie'
    }, common));
    var resumeTv = get('Users/' + userId + '/Items/Resume', Object.assign({
      Limit: CONFIG.rowSize, MediaTypes: 'Video', IncludeItemTypes: 'Episode'
    }, common));
    var nextUp = get('Shows/NextUp', Object.assign({
      UserId: userId, Limit: CONFIG.rowSize, EnableResumable: false
    }, common));
    /* music: most recently played songs, turned into their albums below */
    var played = get('Users/' + userId + '/Items', {
      IncludeItemTypes: 'Audio', Recursive: true, SortBy: 'DatePlayed', SortOrder: 'Descending',
      Filters: 'IsPlayed', Limit: CONFIG.rowSize * 4, Fields: 'PrimaryImageAspectRatio', EnableImageTypes: 'Primary'
    });
    var boxsets = get('Users/' + userId + '/Items', Object.assign({
      IncludeItemTypes: 'BoxSet', Recursive: true, SortBy: 'SortName', Limit: CONFIG.rowSize * 3
    }, common, { Fields: FIELDS + ',ChildCount' }));
    var views = get('Users/' + userId + '/Views');

    return Promise.all([hero, latest, resumeMovies, resumeTv, nextUp, played, boxsets, views].map(function (p) {
      return p.catch(function (e) { console.warn('[now-home]', e); return null; });
    })).then(function (r) {
      var items = function (x) { return (x && x.Items) || []; };
      var res = { hero: items(r[0]), latest: r[1] || [], resumeMovies: items(r[2]), resumeTv: items(r[3]),
                  nextUp: items(r[4]), views: items(r[7]) };

      /* one tile per album, in the order you last played them */
      var seen = {};
      res.listening = items(r[5]).filter(function (s) {
        var k = s.AlbumId || s.Id;
        if (seen[k]) return false;
        seen[k] = 1;
        return true;
      }).slice(0, CONFIG.rowSize);

      /* Movie Collections only: leave out any collection with a show in it */
      var sets = items(r[6]);
      var classify = Promise.all(sets.map(function (bs) {
        return get('Users/' + userId + '/Items', { ParentId: bs.Id, IncludeItemTypes: 'Series', Limit: 1, Recursive: false })
          .then(function (x) { return (x && x.TotalRecordCount) > 0; })
          .catch(function () { return false; });
      })).then(function (isTv) {
        res.movieCollections = sets.filter(function (_, i) { return !isTv[i]; }).slice(0, CONFIG.rowSize);
      });

      var libs = res.views.filter(function (v) {
        return v.CollectionType === 'movies' || v.CollectionType === 'tvshows' || v.CollectionType === 'music';
      });
      var latestPerLib = Promise.all(libs.map(function (v) {
        /* TV: one tile per show, newest content first (not single episodes or seasons) */
        var req = v.CollectionType === 'tvshows'
          ? get('Users/' + userId + '/Items', Object.assign({
              ParentId: v.Id, IncludeItemTypes: 'Series', Recursive: true,
              SortBy: 'DateLastContentAdded,DateCreated', SortOrder: 'Descending', Limit: CONFIG.rowSize
            }, common)).then(function (x) { return (x && x.Items) || []; })
          : get('Users/' + userId + '/Items/Latest', Object.assign({ ParentId: v.Id, Limit: CONFIG.rowSize }, common));
        return req
          .then(function (list) { return { view: v, items: list || [] }; })
          .catch(function () { return { view: v, items: [] }; });
      })).then(function (libRows) { res.libRows = libRows; });

      return Promise.all([classify, latestPerLib]).then(function () { return res; });
    });
  }

  /* link to a library of a given type ("movies", "tvshows", "music") */
  function libraryHash(views, type) {
    var v = views.filter(function (x) { return x.CollectionType === type; })[0];
    if (!v) return '#/home';
    var route = type === 'tvshows' ? 'tv' : type;
    return '#/' + route + '?topParentId=' + encodeURIComponent(v.Id) + '&collectionType=' + type;
  }

  /* ------------------------------------------------------------------ */
  /* building the page                                                  */
  /* ------------------------------------------------------------------ */
  function build(homeTab, data) {
    var old = document.getElementById(ID);
    if (old) old.remove();

    var root = el('div');
    root.id = ID;

    /* banner */
    S.hero = data.hero.filter(function (i) { return (i.BackdropImageTags || []).length; });
    var hero = el('div', 'nh-hero');
    S.hero.forEach(function (i) { hero.appendChild(heroSlide(i)); });
    hero.addEventListener('mouseenter', function () { S.paused = true; });
    hero.addEventListener('mouseleave', function () { S.paused = false; });
    root.appendChild(hero);

    /* rows */
    var rows = el('div', 'nh-rows');
    var serverId = api().serverId();
    var v = data.views;
    var hasLib = function (type) { return v.some(function (x) { return x.CollectionType === type; }); };
    /* the most recently watched part-finished film or episode leads the first row */
    var onTheGo = data.resumeTv.concat(data.resumeMovies).sort(function (a, b) {
      var la = (a.UserData && a.UserData.LastPlayedDate) || '', lb = (b.UserData && b.UserData.LastPlayedDate) || '';
      return la < lb ? 1 : la > lb ? -1 : 0;
    })[0];
    var list = [
      row(['Home', 'New and Trending'], data.latest, null, { size: 'big', feature: onTheGo }),
      hasLib('tvshows') && row(null, data.resumeTv, { text: 'Continue Watching TV', href: libraryHash(v, 'tvshows'),
        emptyText: 'No episodes on the go. Start one and it will appear here.' }),
      hasLib('tvshows') && row(null, data.nextUp, { text: 'Next Up',
        href: '#/list?type=nextup&serverId=' + encodeURIComponent(serverId),
        emptyText: 'Watch an episode of a show and the next one will wait here.' }),
      hasLib('movies') && row(null, data.resumeMovies, { text: 'Continue Watching Movies', href: libraryHash(v, 'movies'),
        emptyText: 'No films on the go. Start one and it will appear here.' })
    ];
    list.forEach(function (r) { if (r) rows.appendChild(r); });

    /* one row per library, NOW-style: "View All / Movies" tile, then the newest
       titles. Order: films, then shows, then music. Films and shows use
       portrait posters, music square covers. Movie Collections (small tiles,
       the same height as the music row) sits straight under the films row. */
    var ORDER = { movies: 0, tvshows: 1, music: 2 };
    (data.libRows || []).slice().sort(function (a, b) {
      return ORDER[a.view.CollectionType] - ORDER[b.view.CollectionType];
    }).forEach(function (lr) {
      var type = lr.view.CollectionType;
      /* Continue Listening sits straight above the music row */
      if (type === 'music') {
        var cl = row(null, data.listening, { text: 'Continue Listening', href: libraryHash(v, 'music'),
          emptyText: 'Albums you play will appear here.' });
        if (cl) rows.appendChild(cl);
      }
      var r = row(null, lr.items, { text: lr.view.Name, href: libraryHash(v, type) },
        { size: type === 'movies' || type === 'tvshows' ? 'poster' : null });
      if (r) rows.appendChild(r);
      if (type === 'movies' && CONFIG.showMovieCollections) {
        var c = row(null, data.movieCollections, { text: 'Movie Collections', href: libraryHash(v, 'movies'),
          emptyText: 'No movie collections yet. In a film’s ⋮ menu choose "Add to collection", or turn on ' +
                     '"Automatically add to collection" in the Movies library settings.' });
        if (c) rows.appendChild(c);
      }
    });
    root.appendChild(rows);

    var sections = homeTab.querySelector(':scope > .sections');
    homeTab.insertBefore(root, sections || homeTab.firstChild);
    homeTab.classList.add('now-home-active');
    homeTab.classList.toggle('now-home-replace', !!CONFIG.replaceJellyfinRows);

    showHero(0);
    clearInterval(S.timer);
    S.timer = setInterval(function () {
      if (!S.paused && document.visibilityState === 'visible') showHero(S.heroIndex + 1);
    }, CONFIG.heroIntervalMs);
  }

  function check() {
    var homeTab = document.querySelector('#indexPage:not(.hide) #homeTab.is-active');
    var root = document.getElementById(ID);
    if (!homeTab) {
      if (root) { clearInterval(S.timer); root.remove(); S.builtFor = null; }
      return;
    }
    if (root && root.parentElement === homeTab) return;
    var userId = uid();
    if (!userId || S.building) return;
    S.building = true;
    loadAll(userId).then(function (data) {
      var tab = document.querySelector('#indexPage:not(.hide) #homeTab.is-active');
      if (tab && !document.getElementById(ID)) build(tab, data);
      S.builtFor = userId;
    }).catch(function (e) {
      console.warn('[now-home] could not build home screen', e);
    }).then(function () { S.building = false; });
  }

  /* clock at the right-hand end of the top bar, e.g. "8:16pm" */
  function clockText() {
    var d = new Date(), h = d.getHours(), m = d.getMinutes();
    return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? 'am' : 'pm');
  }
  function placeClock() {
    if (!CONFIG.showClock) return;
    var bar = document.querySelector('header.MuiAppBar-root .MuiToolbar-root') ||
              document.querySelector('.skinHeader .headerRight');
    if (!bar) return;
    var c = bar.querySelector(':scope > .nh-clock');
    if (!c) { c = el('span', 'nh-clock'); bar.appendChild(c); }
    var t = clockText();
    if (c.textContent !== t) c.textContent = t;
  }
  setInterval(placeClock, 15000);

  addStyles();
  var pending = false;
  new MutationObserver(function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; check(); placeClock(); });
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  window.addEventListener("hashchange", check);
  placeClock();
  check();
})();
