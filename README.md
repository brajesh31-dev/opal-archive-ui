![Opal Archive's etched microfilm title plate](docs/hero.svg)

# Opal Archive UI

[![Pages workflow](https://github.com/brajesh31-dev/opal-archive-ui/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/opal-archive-ui/actions/workflows/pages.yml) · [MIT](LICENSE)

Three browser-native archive tools set into an opalescent film register. Search a small timeline by mark type, enlarge a sample frame, and attach independent review flags. All artwork is original SVG; there are no runtime dependencies.

[Live gallery](https://brajesh31-dev.github.io/opal-archive-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release guide](RELEASE.md)

## Contents

- [Instruments](#instruments)
- [Quickstart](#quickstart)
- [Install from GitHub Packages](#install-from-github-packages)
- [Help with an instrument or install](SUPPORT.md)
- [Contributor guide](CONTRIBUTING.md)
- [Project checklist](docs/CHECKLIST.csv)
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

| Channel | Verified v1.0.0 option |
| --- | --- |
| GitHub Pages | [Open the live gallery](https://brajesh31-dev.github.io/opal-archive-ui/) or an instrument route. Nothing to install. |
| GitHub Packages | [The umbrella and three standalone instruments](https://github.com/users/brajesh31-dev/packages?repo_name=opal-archive-ui) are listed at `1.0.0`. |
| GitHub Release | [v1.0.0](https://github.com/brajesh31-dev/opal-archive-ui/releases/tag/v1.0.0) has four package archives, the source ZIP and `SHA256SUMS`. Verify the checksum before installing a tarball. |
| Public npm | Separate registry. These GitHub links do not verify an npmjs.com publication. |

In the consuming project, scope only this namespace to GitHub Packages:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

Use [GitHub’s authentication guide](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry); don't put an access token in the repository. Pick the leaf you need:

~~~sh
npm install @brajesh31-dev/opal-archive-ui-reel-timeline@1.0.0
npm install @brajesh31-dev/opal-archive-ui-frame-loupe@1.0.0
npm install @brajesh31-dev/opal-archive-ui-review-flags@1.0.0
~~~

The alternative umbrella `@brajesh31-dev/opal-archive-ui@1.0.0` registers all three. Import only on the client. If the registry is unavailable, install the matching downloaded tarball with `npm install ./<archive>.tgz` after verifying its SHA-256. The demonstration uses fictional archive records, not a storage service or document viewer for private material.

Original work by Brajesh Kumar under the [MIT License](LICENSE). See [community expectations](CODE_OF_CONDUCT.md) and [support](SUPPORT.md).
