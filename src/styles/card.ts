import { css } from 'lit';
export const cardStyles = css`
  :host {
    color: var(--primary-text-color);
  }
  * {
    box-sizing: border-box;
  }
  .outer {
    container: vehicle-card / inline-size;
  }
  ha-card {
    display: block;
    border-radius: var(--ha-card-border-radius, 24px);
    padding: var(--tile-padding-large, 12px);
    background: var(--family-surface);
    border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.06));
    /* Bound the halo to this dashboard card; inner tile gaps remain open. */
    overflow: clip;
  }
  .root {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--tile-gap);
    isolation: isolate;
  }
  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  button:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  ha-icon {
    display: inline-flex;
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .vehicle {
    padding: 12px;
    overflow: hidden;
  }
  h2,
  h3,
  p {
    margin: 0;
  }
  .root > .family-header {
    position: relative;
    z-index: 1;
  }
  .vehicle-image {
    height: var(--image-height, 140px);
    display: grid;
    place-items: center;
    container-type: size;
  }
  .image-frame {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .image-frame.cropped {
    width: min(100cqw, calc(100cqh * var(--frame-ratio)));
    height: min(100cqh, calc(100cqw / var(--frame-ratio)));
  }
  .vehicle-image img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    min-height: 0;
    max-height: 100%;
  }
  .image-frame.cropped img {
    position: absolute;
    max-height: none;
    object-fit: fill;
  }
  .energy {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
    margin-top: 4px;
  }
  .battery-figure {
    display: grid;
    text-align: left;
    border: 0;
    background: transparent;
    border-radius: 10px;
    padding: 0;
    min-height: 44px;
  }
  .battery-value {
    font-size: 38px;
    line-height: 1.05;
    font-weight: 600;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  .battery-value small {
    font-size: 18px;
    margin-left: 3px;
    font-weight: 500;
    color: var(--secondary-text-color);
    letter-spacing: -0.02em;
  }
  /* Missing readings say Unavailable without a unit, at a calm label size. */
  .battery-value.family-unavailable,
  .range-value.family-unavailable {
    font-size: 18px;
    font-weight: 400;
    line-height: 1.4;
    letter-spacing: normal;
  }
  .caption {
    font-size: 12px;
    line-height: 1.4;
    color: var(--secondary-text-color);
  }
  .range-figure {
    display: grid;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .range-value {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  .range-figure small {
    font-size: 13px;
    color: var(--secondary-text-color);
    font-weight: 500;
  }
  /* The bar itself is the shared levelMeter(); the card only places it. */
  .battery-meter {
    margin-top: 7px;
  }
  /* As low as every chip of a header, with a target of 44px. */
  .family-chip.charging-status {
    position: relative;
    max-width: 100%;
    min-height: 28px;
    text-align: left;
  }
  .family-chip.charging-status::before {
    content: '';
    position: absolute;
    inset: -8px 0;
  }
  .family-chip.charging-status.active {
    background: color-mix(in srgb, var(--family-brand-fill, var(--family-active)) 16%, transparent);
  }
  /* A jammed lock cannot be pressed, but it must be seen and read. */
  .controls
    .family-device-face:disabled:not([aria-busy='true'])
    > .family-device-tile:has(.family-device-disc[data-tone]) {
    opacity: 1;
  }
  /* A dialog page: groups, tile grids and rows, one under another. */
  .dialog-page,
  .details,
  .tile-section {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  /* The heading of a grid of tiles, in line with the heading inside a group. */
  .tile-section > h3 {
    margin-top: 8px;
    padding-inline: 12px;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  .family-group > p:not(.family-hint) {
    font-size: 13px;
    line-height: 1.5;
  }
  .family-disclosure-content > .family-hint {
    padding-inline: 0;
  }
  .details-content {
    container: vehicle-details / inline-size;
  }
  .empty {
    padding: 8px 12px;
  }
  .compact .vehicle-image {
    float: right;
    width: 42%;
    margin: 8px 0 0 12px;
  }
  .compact .energy {
    min-height: 80px;
    align-items: flex-end;
    align-content: center;
    flex-wrap: wrap;
    justify-content: flex-start;
  }
  .compact .battery-meter {
    clear: both;
  }
  .compact .range-figure {
    text-align: left;
  }
  .compact .range-value {
    font-size: 18px;
  }
  @container vehicle-card (max-width:360px) {
    .vehicle-image {
      max-height: 130px;
    }
  }
  /* "Unavailable" needs more than a third of a 320px phone. */
  @container vehicle-details (max-width:280px) {
    .family-tile-grid.opening-grid > * {
      grid-column: span 3;
    }
  }
  @media (hover: hover) {
    button:not(:disabled):hover {
      filter: brightness(1.08);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    .glow-under {
      animation: none !important;
      transition: none !important;
    }
  }
`;
