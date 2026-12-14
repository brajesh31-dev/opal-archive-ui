![Opal Archive's etched microfilm title plate](docs/hero.svg)

# Opal Archive UI

Three browser-native archive tools set into an opalescent film register. Search a small timeline by mark type, enlarge a sample frame, and attach independent review flags. All artwork is original SVG; there are no runtime dependencies.

| Instrument | Standalone source | Independent package identity |
| --- | --- | --- |
| Archive timeline | [Reel](reel-timeline/index.html) | `@brajesh31-dev/opal-archive-ui-reel-timeline` |
| Frame loupe | [Loupe](frame-loupe/index.html) | `@brajesh31-dev/opal-archive-ui-frame-loupe` |
| Review flags | [Flags](review-flags/index.html) | `@brajesh31-dev/opal-archive-ui-review-flags` |

Serve from the checkout root with `python3 -m http.server 8080`; then open `http://localhost:8080/`. Filter to the desired category and zoom around a record. The graph can be dragged to preview a nearby record without changing selection. Escape or cancelled contact discards the preview. The native radio group also selects every filtered record (whether or not the marker is in the current zoom window).

```html
<script type="module" src="./reel-timeline/reel-timeline.js"></script>
<opal-timeline></opal-timeline>
```

To install one package offline, pack it from the checkout (e.g. `npm pack ./reel-timeline`) and install the archive from a separate consumer. Names do not imply registry publication. [API](docs/API.md) · [Verification](docs/VERIFICATION.md) · [Accessibility](ACCESSIBILITY.md) · [Integration index](llms.txt).

Original work by Brajesh Kumar under the [MIT License](LICENSE).
