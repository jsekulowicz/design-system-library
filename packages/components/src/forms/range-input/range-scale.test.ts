import { describe, expect, it } from 'vitest';
import {
  findFractionAlongTrack,
  findNearestThumb,
  findStartThumb,
  listTicks,
  snapToStep,
  toEnds,
  toFraction,
  toValueAtFraction,
} from './range-scale.js';

const LEVELS = { min: 1, max: 5, step: 1 };
const EVEN_STEPS = { min: 0, max: 10, step: 2 };
const TENTHS = { min: 0, max: 1, step: 0.1 };

describe('the range scale', () => {
  it('snaps a value to the nearest step and keeps it between min and max', () => {
    expect(snapToStep(EVEN_STEPS, 4.9)).toBe(4);
    expect(snapToStep(EVEN_STEPS, 5.1)).toBe(6);
    expect(snapToStep(EVEN_STEPS, -3)).toBe(0);
    expect(snapToStep(EVEN_STEPS, 99)).toBe(10);
  });

  it('snaps to the last step below max when max does not fall on a step, as a native range input does', () => {
    const thirds = { min: 0, max: 10, step: 3 };
    expect(snapToStep(thirds, 18)).toBe(9);
    expect(snapToStep(thirds, 10)).toBe(9);
    expect(snapToStep(thirds, 7)).toBe(6);
  });

  it('clamps without snapping when the step is not positive', () => {
    expect(snapToStep({ min: 0, max: 10, step: 0 }, 7)).toBe(0);
  });

  it('places a value as a fraction of the track, and at the start when min equals max', () => {
    expect(toFraction(LEVELS, 3)).toBe(0.5);
    expect(toFraction({ min: 4, max: 4, step: 1 }, 4)).toBe(0);
  });

  it('turns a fraction of the track back into the nearest step', () => {
    expect(toValueAtFraction(LEVELS, 0.6)).toBe(3);
    expect(toValueAtFraction(LEVELS, -0.2)).toBe(1);
  });

  it('lists one tick for every step from min to max', () => {
    expect(listTicks(EVEN_STEPS)).toEqual([0, 2, 4, 6, 8, 10]);
    expect(listTicks({ min: 5, max: 5, step: 1 })).toEqual([]);
  });

  it('snaps to a fractional step without floating-point noise', () => {
    expect(snapToStep(TENTHS, 0.7)).toBe(0.7);
    expect(snapToStep({ min: 0, max: 0.000001, step: 1e-7 }, 3e-7)).toBe(3e-7);
  });

  it('lists the last tick of a fractional step and each tick without floating-point noise', () => {
    expect(listTicks({ ...TENTHS, max: 0.3 })).toEqual([0, 0.1, 0.2, 0.3]);
  });

  it('reports the sorted ends of two thumbs that passed each other', () => {
    expect(toEnds(LEVELS, [4, 2], true)).toEqual({ start: 2, end: 4 });
  });

  it('reports min as the start of a single thumb', () => {
    expect(toEnds(LEVELS, [3], false)).toEqual({ start: 1, end: 3 });
  });

  it('calls the lower thumb the start thumb, and the first one when both rest on one value', () => {
    expect(findStartThumb([4, 2])).toBe(1);
    expect(findStartThumb([3, 3])).toBe(0);
  });

  it('finds the thumb nearest to a value, preferring the first one on a tie', () => {
    expect(findNearestThumb([1, 5], 4)).toBe(1);
    expect(findNearestThumb([2, 4], 3)).toBe(0);
  });
});

describe('a press on the track', () => {
  const TRACK = { trackLeft: 100, trackWidth: 220, thumbSize: 20, rightToLeft: false };

  it('lands at the start where a thumb centered under the pointer rests on min', () => {
    expect(findFractionAlongTrack({ ...TRACK, pointerX: 110 })).toBe(0);
  });

  it('measures the distance across the travel a thumb center can cover, not the full track', () => {
    expect(findFractionAlongTrack({ ...TRACK, pointerX: 210 })).toBe(0.5);
    expect(findFractionAlongTrack({ ...TRACK, pointerX: 310 })).toBe(1);
  });

  it('counts from the right edge in a right-to-left layout', () => {
    expect(findFractionAlongTrack({ ...TRACK, pointerX: 160, rightToLeft: true })).toBe(0.75);
  });

  it('stays finite on a track no wider than the thumb', () => {
    expect(Number.isFinite(findFractionAlongTrack({ ...TRACK, trackWidth: 20, pointerX: 120 }))).toBe(true);
  });
});
