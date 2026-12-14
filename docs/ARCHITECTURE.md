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
