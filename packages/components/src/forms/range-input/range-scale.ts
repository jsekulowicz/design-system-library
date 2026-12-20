export interface RangeScale {
  min: number;
  max: number;
  step: number;
}

export interface RangeEndsDetail {
  start: number;
  end: number;
}

const FLOAT_TOLERANCE = 1e-9;

function countDecimals(value: number): number {
  const [mantissa = '', exponent = '0'] = String(value).split('e');
  const [, fraction = ''] = mantissa.split('.');
  return Math.max(0, fraction.length - Number(exponent));
}

function roundToTheScale(scale: RangeScale, value: number): number {
  return Number(value.toFixed(Math.max(countDecimals(scale.min), countDecimals(scale.step))));
}

function countStepsAcross(scale: RangeScale): number {
  return Math.max(0, Math.floor((scale.max - scale.min) / scale.step + FLOAT_TOLERANCE));
}

export function snapToStep(scale: RangeScale, value: number): number {
  if (scale.step <= 0) {
    return scale.min;
  }
  const nearest = Math.round((value - scale.min) / scale.step);
  const steps = Math.min(countStepsAcross(scale), Math.max(0, nearest));
  return roundToTheScale(scale, scale.min + steps * scale.step);
}

export function toFraction(scale: RangeScale, value: number): number {
  const span = scale.max - scale.min;
  return span > 0 ? (value - scale.min) / span : 0;
}

export function toValueAtFraction(scale: RangeScale, fraction: number): number {
  return snapToStep(scale, scale.min + fraction * (scale.max - scale.min));
}

export function listTicks(scale: RangeScale): number[] {
  const count = scale.step > 0 && scale.max > scale.min ? countStepsAcross(scale) + 1 : 0;
  return Array.from({ length: count }, (_unused, index) => roundToTheScale(scale, scale.min + index * scale.step));
}

export function toEnds(scale: RangeScale, thumbValues: readonly number[], range: boolean): RangeEndsDetail {
  const [first = scale.min, second = first] = thumbValues;
  if (!range) {
    return { start: scale.min, end: first };
  }
  return { start: Math.min(first, second), end: Math.max(first, second) };
}

export function findStartThumb(thumbValues: readonly number[]): number {
  const [first = 0, second = first] = thumbValues;
  return first <= second ? 0 : 1;
}

export function findNearestThumb(thumbValues: readonly number[], value: number): number {
  const distances = thumbValues.map((thumb) => Math.abs(value - thumb));
  return distances.indexOf(Math.min(...distances));
}

export interface TrackPress {
  pointerX: number;
  trackLeft: number;
  trackWidth: number;
  thumbSize: number;
  rightToLeft: boolean;
}

export function findFractionAlongTrack(press: TrackPress): number {
  const travel = Math.max(1, press.trackWidth - press.thumbSize);
  const fromLeft = (press.pointerX - press.trackLeft - press.thumbSize / 2) / travel;
  return press.rightToLeft ? 1 - fromLeft : fromLeft;
}
