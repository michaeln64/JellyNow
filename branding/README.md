# JellyNow branding

<p align="center"><img src="logo/jellynow-icon-256.png" width="160" alt="JellyNow logo: a dark teal jellyfish in a teal jelly blob, on white"></p>

The JellyNow logo is a hand-drawn jellyfish inside a teal **jelly blob**: a
soft, wobbly circle with a drip falling from the bottom and a glossy shine.
It grew out of the "o" in the JellyNow wordmark sketches. The colours step from
light to dark: **white**, then **JellyNow Teal**, then **Dark Teal**.

## Logo files

| File | Use it for |
|---|---|
| [`logo/jellynow-icon.svg`](logo/jellynow-icon.svg) | The main logo, as a square with a white background. App icons, social images, anywhere it sits alone. |
| `logo/jellynow-icon-1024.png`, `-512`, `-256` | The same as PNG pictures. |
| [`logo/jellynow-mark.svg`](logo/jellynow-mark.svg) | The jelly blob and jellyfish only, with no background. For putting on a colour or photo of your own. |
| `logo/jellynow-mark-1024.png`, `-512`, `-256` | The same as PNG pictures, with a transparent background. |
| [`logo/jellynow-favicon.svg`](logo/jellynow-favicon.svg) | A simpler version for very small sizes (browser tabs, 16–32 px): no drip or shine, fewer and thicker tentacles, and a thin white rim so it shows on dark and light tabs. |

The app installs its own copies from [`web/icons/`](../web/icons). Those are
the home-screen icons (180, 192 and 512 px) and the tab icon.

## Colours

<p><img src="colours/palette.png" width="700" alt="The JellyNow colours: White, JellyNow Teal, Light Teal, Dark Teal and Night"></p>

| Name | Hex | RGB | Where it's used |
|---|---|---|---|
| **White** | `#FFFFFF` | 255, 255, 255 | Logo background, text, the Play button |
| **JellyNow Teal** | `#19A7A3` | 25, 167, 163 | The logo's jelly blob, focus outlines, labels, highlights. The main brand colour. |
| **Light Teal** | `#22C3BE` | 34, 195, 190 | A brighter teal for small highlights on dark backgrounds |
| **Dark Teal** | `#13242A` | 19, 36, 42 | The jellyfish, and panels and cards in the app |
| **Night** | `#0B1315` | 11, 19, 21 | The app's background |

In `web/jellynow.css` the teal is `--now-focus` and the background is
`--now-bg`.

## Type

- **Phones:** [Figtree](https://fonts.google.com/specimen/Figtree), a free
  font close to the rounded style of the NOW app.
- **Laptop and TV:** the device's own system font (San Francisco, Segoe UI,
  Roboto).
- **Banner titles:** thin capitals (weight 300) with a little extra letter
  spacing.

## Using the logo

- Leave clear space around it of at least a quarter of its width.
- Don't recolour the jellyfish or the blob, stretch the logo, or add shadows
  or outlines. On a dark background, use the mark on its own: the teal blob
  stands out without the white square.
- Below about 48 px, use the favicon version, since the thin tentacles and the
  drip blur at small sizes.
- JellyNow is an independent theme for [Jellyfin](https://jellyfin.org). It's
  inspired by NOW's look, and not made by or connected to Jellyfin or
  NOW/Sky.
