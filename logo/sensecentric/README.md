# Sensecentric logo

Open `index.html` through a local server to see everything on one page.

`dark` files go on dark backgrounds, `light` files on light ones.

## What to use

| Need | File |
| --- | --- |
| Logo wider than 300 px | `logo/sensecentric-{dark,light}.svg` |
| Logo from 180 to 300 px wide | `logo/sensecentric-small-{dark,light}.svg` |
| Logo narrower than 180 px | `logo/sensecentric-tiny-{dark,light}.svg` |
| Logo where SVG is not accepted | `logo/sensecentric-{dark,light}.png`, 2400 px, transparent |
| One-colour print, engraving, large formats | `logo/sensecentric-mono-{black,white}.svg` |
| Sphere without the name | `mark/mark-{dark,light}.png`, 1024 px, and `mark-{dark,light}-256.png` |
| One-colour sphere | `mark/mark-mono-{black,white}.svg` |
| Avatar, app icon | `icons/icon-1024.png` |
| Browser tab | `icons/favicon.ico` and `icons/icon-96.png` |
| Link preview | `social/og-image.png`, 1200 × 630 |
| Animation on a web page | `animation/sensecentric-logo.js` |
| Animation in slides and video | `animation/sensecentric-{dark,light}.mp4`, 1920 × 1080, 10 s |

The sphere inside the colour SVG files is an embedded picture; only the name is vector. Use the one-colour files where a true vector is required.

Each icon size has its own drawing. Take the file of the right size instead of scaling a large one down, and give high-density screens the file twice as large.

## Page icons

```html
<link rel="icon" href="logo/sensecentric/icons/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" href="logo/sensecentric/icons/icon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="logo/sensecentric/icons/apple-touch-icon.png">
<link rel="manifest" href="logo/sensecentric/icons/site.webmanifest">
```

## Animated logo

A custom element without dependencies. It fills the width of its container.

```html
<script type="module" src="logo/sensecentric/animation/sensecentric-logo.js"></script>
<sensecentric-logo theme="dark"></sensecentric-logo>
<sensecentric-logo variant="mark" theme="light"></sensecentric-logo>
```

| Member | Meaning |
| --- | --- |
| `theme` | `dark` (default) or `light` |
| `variant` | `logo` (default) or `mark`, the sphere alone |
| `play()`, `pause()`, `paused`, `currentTime` | same as on `<video>`; `currentTime = 0` replays |

The animation stops while it is off screen. With reduced motion turned on, or without WebGL 2, the element shows the static logo, so keep the folder structure as it is.

Each element on a page uses one WebGL context, and browsers allow about 16. For lists and repeated places use the static files.
