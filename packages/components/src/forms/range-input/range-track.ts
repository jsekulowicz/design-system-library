import { html, nothing, type TemplateResult } from 'lit';
import { listTicks, toFraction, type RangeEndsDetail, type RangeScale } from './range-scale.js';

export interface RangeTrackField extends RangeScale {
  ticks: boolean;
}

function renderTicks(field: RangeTrackField, { start, end }: RangeEndsDetail): TemplateResult[] {
  return listTicks(field).map(
    (tick) =>
      html`<span
        class="tick ${tick >= start && tick <= end ? 'tick--within' : ''}"
        part="tick"
        style="--ds-range-tick: ${toFraction(field, tick)}"
      ></span>`,
  );
}

export function renderTrack(field: RangeTrackField, ends: RangeEndsDetail): TemplateResult {
  return html`<div class="track" part="track">
    <div
      class="fill"
      part="fill"
      style="--ds-range-start: ${toFraction(field, ends.start)}; --ds-range-end: ${toFraction(field, ends.end)}"
    ></div>
    ${field.ticks ? renderTicks(field, ends) : nothing}
  </div>`;
}
