# API

`<opal-timeline>` exposes stable record IDs in `value`: dawn-quay, bridge-note, tram-cut, splice-log, and night-roll. Set a visible ID to select it programmatically; invalid and filtered IDs are ignored. The `filter` property is all, image, or note, and `zoom` ranges from 1 to 3. Filtering preserves a matching ID; if the selected ID is hidden it selects the first remaining one. Zoom centers around the selected time where the reel bounds allow and does not deselect it.

Graph drag previews a record without altering the radio selection. Release commits and emits one `opal-select` event on a changed ID. Native radio change and a forced fallback from a user filter change also emit. The event bubbles and crosses the shadow boundary with `{id, filter, reason}`. Programmatic writes do not emit. A filtered radio outside the zoom window can be selected and pans into view. Cancelling the gesture returns to the saved ID.

`<opal-loupe>` exposes a 1–3 integer `value`. The optical preview changes the actual viewBox with an exact centered crop; a user change emits `opal-loupe-change` with `detail.value`.

`<opal-flags>` exposes a defensive array of recognized codes (catalog, scratch, caption). Programmatic values omit duplicates and unknown codes. Users get named native checkboxes, and a change emits `opal-flags-change` with a copied `detail.flags` array.
