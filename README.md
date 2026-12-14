![Opal Archive's etched microfilm title plate](docs/hero.svg)

# Opal Archive UI

Three browser-native archive tools set into an opalescent film register. Search a small timeline by mark type, enlarge a sample frame, and attach independent review flags. All artwork is original SVG; there are no runtime dependencies.

[Live gallery](https://brajesh31-dev.github.io/opal-archive-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release guide](RELEASE.md)

## Contents

- [Instruments](#instruments)
- [Quickstart](#quickstart)
- [Install from GitHub Packages](#install-from-github-packages)
- [Artwork notice](NOTICE)

## Instruments

| Instrument | Standalone source | Independent package identity |
| --- | --- | --- |
| Archive timeline | [Reel](reel-timeline/index.html) | `@brajesh31-dev/opal-archive-ui-reel-timeline` |
| Frame loupe | [Loupe](frame-loupe/index.html) | `@brajesh31-dev/opal-archive-ui-frame-loupe` |
| Review flags | [Flags](review-flags/index.html) | `@brajesh31-dev/opal-archive-ui-review-flags` |

## Quickstart

Serve from the checkout root with `python3 -m http.server 8080`; then open `http://localhost:8080/`. Filter to the desired category and zoom around a record. The graph can be dragged to preview a nearby record without changing selection. Escape or cancelled contact discards the preview. The native radio group also selects every filtered record (whether or not the marker is in the current zoom window).

```html
<script type="module" src="./reel-timeline/reel-timeline.js"></script>
<opal-timeline></opal-timeline>
```

To install one package offline, pack it from the checkout (e.g. `npm pack ./reel-timeline`) and install the archive from a separate consumer. Local packing does not verify registry availability. [API](docs/API.md) · [Verification](docs/VERIFICATION.md) · [Accessibility](ACCESSIBILITY.md) · [Integration index](llms.txt).

## Install from GitHub Packages

Configure and authenticate the `@brajesh31-dev` scope for GitHub Packages before choosing a module:

~~~sh
npm install @brajesh31-dev/opal-archive-ui-reel-timeline
npm install @brajesh31-dev/opal-archive-ui-frame-loupe
npm install @brajesh31-dev/opal-archive-ui-review-flags
~~~

The alternative umbrella is `@brajesh31-dev/opal-archive-ui`. Import modules in the browser to register elements; GitHub Packages is separate from public npm.

Original work by Brajesh Kumar under the [MIT License](LICENSE).
