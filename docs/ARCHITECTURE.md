# Opal Archive architecture

Each file registers one browser custom element. The umbrella imports all three. The root gallery and standalone routes both use real component modules, not duplicate demo state.

~~~mermaid
flowchart LR
  F[Record filter and zoom] --> G[Select visible record context]
  D[Pointer preview] -->|commit| S[Store stable record ID]
  D -->|cancel| G
  K[Native radio] --> S
  S --> V[Update semantic value and emit user event]
  V --> A[Render reel transition or reduced-motion snap]
  L[Native loupe range] --> M[Constrain sample magnification]
  R[Review flag controls] --> T[Update independent review set]
~~~

Filtering and zoom change record presentation without imposing a persistence scheme. A host can connect review flags or magnification to a selected record if it wants; the tools do not require each other's state.

## State and event boundaries

| Instrument | Transient state | Committed output |
| --- | --- | --- |
| Reel Timeline | Pointer preview and zoom window | One stable record ID, with filter and reason in the user event. |
| Frame Loupe | The rendered crop | Integer magnification from 1 to 3. |
| Review Flags | Native checkbox focus and presentation | A copied array of recognized review flags. |

Filter and zoom are presentation controls; they do not turn an array index into a record identity. A user filter change that hides the selected ID may commit the first remaining record. A graph drag is preview only until release, and cancellation restores the saved ID. Native radio controls remain the equivalent selection path even for a filtered record outside the displayed zoom interval.

The host can listen for `opal-select`, `opal-loupe-change`, and `opal-flags-change` without reading the shadow DOM. Programmatic assignments are silent, so a host can restore state without pretending the user made a change. See [API](API.md) for exact payloads. Use fictional record IDs and keep any real document storage, credentials, or review history outside these elements.

## Build, package and preview

The umbrella registers all three; each standalone import registers exactly its own tag. The gallery uses the same runtime modules as the component demos. Pages copies a defined set of artifacts and writes a version marker for the workflow's commit. The marker is a preview identity, not proof of a package publication. Check the gallery, archive and registry separately using the [release guide](../RELEASE.md).
