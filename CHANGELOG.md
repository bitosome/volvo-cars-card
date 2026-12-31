# Changelog

## 0.10.0 — 2026-12-31

- The car's name moved out of the picture tile into the family's header: a disc with a car, lit while charging in the colour of the charging glow, then the name and the charging state. The charging state still opens its Home Assistant details. Power and time left stand under the name.
- Open doors and windows are tiles with an orange disc between the picture and the controls, in place of the orange pills. So are sensors that are unavailable. Lock, climate and details keep their places when a door opens.
- A jammed lock says "Needs attention" in full and is no longer dimmed.
- While a command is on its way or the lock cannot be pressed, its tile reads "Lock" with the state under it ("Unlocking…", "Unavailable"), so the three controls stay in one row on the narrowest phone. A pressed tile keeps the keyboard focus until the car answers.
- Battery and range have their label above the value, as every other tile, and both numbers stand on one line.
- The text of the unlock confirmation has the same size and place as in every other card.
- The picture tile has the brighter face while the car charges, together with its glow.
- Details: groups and tiles 8px apart instead of sections with lines between them. The four charging readings are plain facts with a chevron, no longer in the accent colour, and "Ac" is "AC". Doors and windows are tiles, three to a row; the line that repeated the open ones is gone, and only openings without a sensor are named in words. Flash, honk and climate are tiles, location and odometer rows with a disc, and Reading timestamps opens in a tile of its own.
- **The visual editor opens.** It was missing from every earlier build, so Home Assistant showed only the code editor. Its lists no longer run past the right edge.
- Needs `@bitosome/ha-card-ui` 2.0.0.

## 0.9.0 — 2026-12-30

- Space Hub look: Lock, Climate and Details are device tiles in a row under the car, with the icon on the left. While the car is unlocked its tile has the red disc, the brighter face and a red glow. The confirmations and commands are unchanged.
- On a very narrow card (330px or less) the lock takes a row of its own, so "Unlocking…" fits. A tile whose command is running is no longer dimmed, and a lock without a state reads "Lock" and "Unavailable" with an alert disc.
- Uses `@bitosome/ha-card-ui` 1.14.0.

## 0.8.1 — 2026-11-03

- Bundle shared UI 1.5.0. The battery bar is the shared family level meter, so it has the same 6px track, colours and target marker as the SmartEVSE battery and the Vallox fan speed. The battery bands (green from 60 %, orange from 20 %, red below 20 %) now come from the shared library.

## 0.8.0 — 2026-11-03

- Bundle shared UI 1.4.0. The charging status and open-door chips use the shared family chips and tones; unknown plug or opening data shows as an outlined unavailable chip.
- Missing battery and range readings say Unavailable without a unit instead of a dash.
- Format the odometer, battery, range and reading timestamps with the Home Assistant profile's language, number format, 12/24-hour clock and time zone.
- Use the theme's primary colour for focus rings, the family success, warning, error and active aliases for status colours, and the canonical `mdi:lock` icon for a locked car.
- Find-your-car, climate and charging diagnostic buttons use the shared quiet action style; secondary actions use the shared action colours. Setup and waiting messages use the shared state style.
- Align spacing and type with the family guide: 12px card padding, a 38px battery reading, 15px section titles and 13px detail text.
- Preserve vehicle commands, unlock confirmation, battery bands, entity selection and configuration.

## 0.7.9 — 2026-11-02

- Colour the battery meter by level: green from 60 %, yellow from 20 % to 59 %, red below 20 %. Uses the theme's success, warning and error colours; the band no longer changes to the charging accent while charging.

## 0.7.5 — 2026-10-28

- Read charging glow colors, intensity and pulse speed directly from an explicitly configured SmartEVSE controller.
- Match charger-card charging, connected/idle and fault glows; keep disconnected and unavailable states neutral.
- Add a controller selector to the visual editor; preserve shared glow layering and reduced-motion behavior.

## 0.7.4 — 2026-10-26

- Keep the original loaded car image when cropping transparent margins instead of loading it again inside SVG. This removes the permanent small-image fallback after a second-load failure.
- Reconcile already-loaded images after render/reconfiguration, so image sizing does not depend on receiving another load event.
- Preserve responsive image proportions, configured height and safe uncropped fallback for images that cannot be sampled.

## 0.7.3 — 2026-10-26

- Bound activation glows to the outer dashboard card so they cannot wash over neighboring cards. Keep internal tile gaps, focus rings and native top-layer dialogs visible.

## 0.7.2 — 2026-10-26

- Bundle shared UI 1.0.1 to keep notices above activation glows while retaining existing controls and domain behavior.

## 0.7.1 — 2026-10-26

- Use the canonical Details icon and identify native and shared modal launchers consistently for assistive technology.
- Keep direct Lock actions distinct from Unlock or code-entry dialogs; preserve existing vehicle commands and acknowledgement behavior.

## 0.7.0 — 2026-10-25

- Bundle the versioned `@bitosome/ha-card-ui` package for Space Hub tokens, activation glows, reusable feedback and modal behavior.
- Use one shared navigation controller and native modal shell for Details, Climate and bound Unlock confirmations; X, Escape and backdrop share one dismissal policy.
- Keep the dashboard stable while details scroll, restore focus on close and hand off to Home Assistant more-info without competing top layers.
- Preserve vehicle-state interpretation, explicit commands and pending acknowledgement safeguards.

## 0.6.7 — 2026-10-25

- Use shared Space Hub actions and native dialog geometry, safe-area margins, bounded content scrolling and focus restoration.
- Add the same MDI X to unlock confirmation; preserve Cancel as the initial focus and keep dismissal separate from vehicle commands.
- Support deliberate backdrop dismissal and release modal ownership before Home Assistant more-info.
- Preserve charging interpretation, open-door chips and current-state lock icons.
- Validate 74 frontend tests plus 320px details and short mobile confirmation fixtures.
