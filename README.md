<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.png">
  <img src="docs/logo-light.png" width="440" alt="Avatar Configurator">
</picture>

**Build a cartoon avatar in the browser and use it as SVG, PNG or JSON.**<br>
A self-contained widget for any web page: pick hair, beard, eyes, glasses and clothing, roll the dice, save. Built on the AvataaarsJs library and extended with about 70 new parts.

[![License: MIT](https://img.shields.io/badge/license-MIT-1f7ed0)](LICENSE.txt)
![Status: prototype](https://img.shields.io/badge/status-prototype-e58e0a)
![Platform: browser](https://img.shields.io/badge/platform-browser-24292f)<br>
![JavaScript](https://img.shields.io/badge/code-JavaScript-f7df1e)
![No build step](https://img.shields.io/badge/build-none-3fa34d)

<img src="docs/hero.jpg" width="100%" alt="The configurator: a large preview with Random and Save on the left; categories, hair colours and hairstyles shown as small faces on the right. Four sample avatars behind it.">

<sub>Rendered from the real configurator with made-up faces. The interface is in German.</sub>

[Features](#features) · [Run](#run) · [Embed](#embed) · [How it works](#how-it-works) · [Tests](#tests) · [License](#origin-and-licenses)

</div>

> [!NOTE]
> Status: clickable prototype. The configurator works and has been checked in the browser on desktop and phone widths, in light and dark mode. It has not been embedded in a CMS yet. The interface text is German only.

## Features

- **Live preview** with every option shown as a small picture of your own face.
- **About 70 new parts** on top of the original set: hairstyles, caps and a hard hat, beards, eyes, glasses, clothing, shirt prints, mouths, noses and skin tones.
- **Random with lock:** lock any feature and it survives the dice.
- **Undo and redo**, also with Cmd/Ctrl+Z.
- **Export** as SVG, PNG (1024 px) or JSON, and load a saved JSON again.
- **Keyboard and phone:** arrow keys move through tabs and options; on narrow widths the preview stays pinned at the top.
- **Light and dark**, following the page.
- **Old avatars stay the same:** a saved configuration from the original library draws exactly the same face.

## Run

Open `index.html` in a browser. There is no build step. Or use a small server:

```bash
python3 -m http.server 8817 --bind 127.0.0.1
```

Then open `http://localhost:8817`. The demo page loads the Figtree font from Google Fonts; without a network the system font is used.

## Embed

The configurator is one widget. It needs `css/konfigurator.css` and four scripts: `avataaars.js`, `js/neue-teile.js`, `js/katalog.js`, `js/konfigurator.js`.

```html
<input type="hidden" name="avatar_config" id="avatar_config">
<div id="avatar"></div>
<script>
  const k = AvatarKonfigurator.mount(document.getElementById('avatar'), {
    value: savedConfig,                                 // optional
    eingabe: document.getElementById('avatar_config'),  // receives the JSON on every change
    onChange: (config) => {},
    onSave: (config, svg) => {},                        // click on "Speichern" (save)
    speichernText: 'Speichern',                         // label of the save button
    speicher: false,   // or a key under which the browser keeps the state and saved variants
    oben: 0,           // height of a fixed page header in pixels
  });
  k.get(); k.set(config); k.svg(280); k.png();
</script>
```

- The element fires `avatar:change` and `avatar:save`, each with `detail.config`.
- All classes start with `ak-`. All colours are variables named `--ak-…` on `.ak-huelle` and can be overridden. The widget inherits the font from the page.
- Light and dark follow the page's `color-scheme`. `data-thema="hell"` (light) or `"dunkel"` (dark) on the element forces one.
- The layout follows the width of its container, not the window. Below 780 px the preview moves to the top and stays there while scrolling.

To use only the drawing library:

```html
<script src="avataaars.js"></script>
<script src="js/neue-teile.js"></script>
<script>
  document.body.innerHTML = Avataaars.create({ style: 'circle', top: 'quiff', facialHair: 'circleBeard' });
</script>
```

## How it works

| File | Content |
|---|---|
| `avataaars.js` | the original library, unchanged |
| `js/neue-teile.js` | the new parts, appended to the library |
| `js/katalog.js` | German names, categories, colours, start face |
| `js/konfigurator.js` | the widget `AvatarKonfigurator` |
| `css/konfigurator.css` | the widget's styles |
| `index.html`, `css/demo.css` | demo page around the widget |
| `tests/alte-gesichter.js` | checks that saved faces stay the same |
| `docs/readme-bilder.sh`, `docs/readme-art.html` | render the logo and hero image of this README |

For missing or unknown values the library draws `default` or the first part in the list, and `shortWaved` for hair. Saved faces therefore stay the same as long as these rules hold:

1. Never rename, change or reorder existing parts. Only append new ones.
2. Never use the name `noHair` or the old names such as `ShortHairShortFlat`. Older saved faces contain them and get the fallback part.
3. A new field needs a default that changes nothing. The nose is such a field: without `nose` the original nose is drawn.

To add a part, append it in `js/neue-teile.js`, give it a name in `js/katalog.js` and run the test. The canvas is 280 × 280. Parts are flat shapes without outlines; shadows are black at 10–25 % opacity.

## Tests

```bash
node tests/alte-gesichter.js
```

The test draws 3,229 faces with the original library and with the extended one, including unknown values, and expects no difference.

## Origin and licenses

- **Code:** [AvataaarsJs](https://github.com/HB0N0/AvataaarsJs), Copyright (c) 2020 Hannes Bosch, MIT License, see [LICENSE.txt](LICENSE.txt). The history of the original is included.
- **Artwork:** Avataaars by Pablo Stanley. In his [2017 announcement](https://pablostanley.substack.com/p/1511305_avataaars) he writes: "Use it freely for your personal or commercial projects." That is a free permission to use, but not a standard license. It says nothing explicit about redistribution or modification. The website avataaars.com was offline on 23 December 2026.
- According to the original, parts come from [DiceBear Avatars](https://github.com/dicebear/dicebear), code under the MIT License, Copyright Florian Körner.
