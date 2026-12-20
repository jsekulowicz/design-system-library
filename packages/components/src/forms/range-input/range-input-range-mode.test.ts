import { beforeEach, describe, expect, it } from 'vitest';
import type { DsRangeInput } from './range-input.js';
import './define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeEach(() => {
  resetTestDom();
});

function getThumbs(el: DsRangeInput): HTMLInputElement[] {
  return Array.from(el.shadowRoot!.querySelectorAll('input'));
}

function moveThumb(input: HTMLInputElement, value: number, type: 'input' | 'change' = 'input'): void {
  input.value = String(value);
  input.dispatchEvent(new Event(type, { bubbles: true }));
}

function collectEvents(el: DsRangeInput, name: string): CustomEvent[] {
  const events: CustomEvent[] = [];
  el.addEventListener(name, (event) => events.push(event as CustomEvent));
  return events;
}

function resetLikeAForm(el: DsRangeInput): void {
  (el as DsRangeInput & { formResetCallback(): void }).formResetCallback();
}

describe('<ds-range-input range>', () => {
  it('spans from min to max when no ends are given', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range min="1" max="5"></ds-range-input>');
    const [first, second] = getThumbs(el);

    expect(first?.value).toBe('1');
    expect(second?.value).toBe('5');
    expect(el.value).toBe('1,5');
  });

  it('puts each native thumb on its own end when the scale runs past the browser default of 0 to 100', async () => {
    const el = await mount<DsRangeInput>(
      '<ds-range-input range min="-50" max="500" step="10" start="-20" end="350"></ds-range-input>',
    );

    expect(getThumbs(el).map((thumb) => thumb.value)).toEqual(['-20', '350']);
  });

  it('reads min, max, start and end given as text properties, the way Vue sets static attributes', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range></ds-range-input>');

    Object.assign(el, { min: '1', max: '5', start: '2', end: '4' });
    await el.updateComplete;

    expect(el.min).toBe(1);
    expect(el.value).toBe('2,4');
    expect(getThumbs(el).map((thumb) => thumb.value)).toEqual(['2', '4']);
  });

  it('snaps the given ends to the step and reports the lower one as start', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range max="10" step="2" start="7" end="3"></ds-range-input>');

    expect(el.value).toBe('4,8');
  });

  it('emits both ends while a thumb moves and when it is released', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="20" end="80"></ds-range-input>');
    const inputs = collectEvents(el, 'ds-input');
    const changes = collectEvents(el, 'ds-change');
    const [first] = getThumbs(el);

    moveThumb(first!, 30);
    moveThumb(first!, 40, 'change');

    expect(inputs[0]?.detail).toEqual({ start: 30, end: 80 });
    expect(changes[0]?.detail).toEqual({ start: 40, end: 80 });
    expect(el.start).toBe(40);
  });

  it('sends both new ends to the form already while ds-change fires', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range name="span" start="20" end="80"></ds-range-input>');
    let submittedDuringChange: unknown = null;
    el.addEventListener('ds-change', () => {
      submittedDuringChange = el.submittedValue;
    });

    moveThumb(getThumbs(el)[0]!, 40, 'change');

    expect(submittedDuringChange).toBe('40,80');
  });

  it('lets a thumb pass the other one, so two thumbs on one value never lock each other', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="50" end="50"></ds-range-input>');
    const changes = collectEvents(el, 'ds-change');
    const [, second] = getThumbs(el);

    moveThumb(second!, 30, 'change');

    expect(changes[0]?.detail).toEqual({ start: 30, end: 50 });
  });

  it('names each thumb after the end it holds, swapping the names when the thumbs pass each other', async () => {
    const el = await mount<DsRangeInput>(
      '<ds-range-input range start="20" end="60" start-label="Lowest" end-label="Highest"></ds-range-input>',
    );
    const [first, second] = getThumbs(el);

    expect(first?.getAttribute('aria-label')).toBe('Lowest');
    moveThumb(first!, 90);
    await el.updateComplete;

    expect(first?.getAttribute('aria-label')).toBe('Highest');
    expect(second?.getAttribute('aria-label')).toBe('Lowest');
  });

  it('gives the lower value back to the first thumb once a thumb is released past the other, so Tab reaches the start first', async () => {
    const el = await mount<DsRangeInput>(
      '<ds-range-input range start="20" end="60" start-label="Lowest" end-label="Highest"></ds-range-input>',
    );
    const [first, second] = getThumbs(el);
    first!.focus();

    moveThumb(first!, 90, 'change');
    await el.updateComplete;

    expect([first?.value, second?.value]).toEqual(['60', '90']);
    expect(first?.getAttribute('aria-label')).toBe('Lowest');
    expect(el.shadowRoot!.activeElement).toBe(second);
  });

  it('keeps the focus on the thumb it was on when the thumbs swap places', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="20" end="60"></ds-range-input>');
    const [first, second] = getThumbs(el);
    second!.focus();

    moveThumb(first!, 90, 'change');
    await el.updateComplete;

    expect(el.shadowRoot!.activeElement).toBe(first);
    expect(first?.value).toBe('60');
  });

  it('leaves the focus where the player moved it while the thumbs were swapping', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="20" end="60"></ds-range-input>');
    const outside = document.createElement('button');
    document.body.append(outside);
    const [first] = getThumbs(el);
    first!.focus();

    moveThumb(first!, 90, 'change');
    outside.focus();
    await el.updateComplete;

    expect(document.activeElement).toBe(outside);
  });

  it('keeps both thumbs where they are while a thumb is still being dragged past the other', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="20" end="60"></ds-range-input>');
    const [first, second] = getThumbs(el);

    moveThumb(first!, 90);
    await el.updateComplete;

    expect([first?.value, second?.value]).toEqual(['90', '60']);
  });

  it('keeps the dragged thumb in place when the host sends the sorted ends back', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="20" end="60"></ds-range-input>');
    const [first, second] = getThumbs(el);
    el.addEventListener('ds-input', (event) => {
      const { start, end } = (event as CustomEvent).detail;
      el.start = start;
      el.end = end;
    });

    moveThumb(first!, 90);
    await el.updateComplete;

    expect(first?.value).toBe('90');
    expect(second?.value).toBe('60');
  });

  it('reads each value out through formatValue and shows the range with show-value', async () => {
    const el = await mount<DsRangeInput>(
      '<ds-range-input range min="1" max="3" start="1" end="2" show-value></ds-range-input>',
    );
    el.formatValue = (value) => ['Low', 'Mid', 'High'][value - 1] ?? '';
    await el.updateComplete;
    const [first, second] = getThumbs(el);

    expect(first?.getAttribute('aria-valuetext')).toBe('Low');
    expect(second?.getAttribute('aria-valuetext')).toBe('Mid');
    expect(el.shadowRoot!.querySelector('output')?.textContent).toBe('Low - Mid');
  });

  it('shows a single value when both ends meet', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="4" end="4" show-value></ds-range-input>');

    expect(el.shadowRoot!.querySelector('output')?.textContent).toBe('4');
  });

  it('marks every step with a tick and highlights the ticks inside the range', async () => {
    const el = await mount<DsRangeInput>(
      '<ds-range-input range min="1" max="5" start="2" end="3" ticks></ds-range-input>',
    );
    const ticks = Array.from(el.shadowRoot!.querySelectorAll('.tick'));

    expect(ticks.map((tick) => tick.classList.contains('tick--within'))).toEqual([false, true, true, false, false]);
  });

  it('shows the two captions at the ends of the track', async () => {
    const el = await mount<DsRangeInput>(
      '<ds-range-input range min-caption="Easy" max-caption="Hard"></ds-range-input>',
    );
    const captions = Array.from(el.shadowRoot!.querySelectorAll('.captions span'));

    expect(captions.map((caption) => caption.textContent)).toEqual(['Easy', 'Hard']);
  });

  it('moves the nearer thumb to a press on the track and keeps the focus on that thumb', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="40" end="60"></ds-range-input>');
    const changes = collectEvents(el, 'ds-change');
    const wrap = el.shadowRoot!.querySelector<HTMLElement>('.wrap')!;
    wrap.getBoundingClientRect = () => DOMRect.fromRect({ x: 0, y: 0, width: 100, height: 20 });
    const press = new MouseEvent('pointerdown', { clientX: 10, bubbles: true, cancelable: true });

    wrap.dispatchEvent(press);

    expect(changes[0]?.detail).toEqual({ start: 10, end: 60 });
    expect(press.defaultPrevented).toBe(true);
    expect(el.shadowRoot!.activeElement?.id).toBe('thumb-0');
  });

  it('neither moves nor emits while disabled', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range disabled start="20" end="80"></ds-range-input>');
    const events = collectEvents(el, 'ds-change');
    const [first] = getThumbs(el);

    moveThumb(first!, 50, 'change');

    expect(events).toHaveLength(0);
    expect(first?.value).toBe('20');
  });

  it('returns both thumbs to the start and end it was given when its form resets', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="20" end="60"></ds-range-input>');
    const [first, second] = getThumbs(el);
    moveThumb(first!, 90, 'change');
    await el.updateComplete;

    resetLikeAForm(el);
    await el.updateComplete;

    expect(el.value).toBe('20,60');
    expect([first?.value, second?.value]).toEqual(['20', '60']);
  });

  it('turns back into one value when range is switched off', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range start="20" end="60"></ds-range-input>');

    el.range = false;
    await el.updateComplete;

    expect(el.value).toBe('0');
    expect(getThumbs(el)).toHaveLength(1);
  });

  it('reports ends on a fractional step without floating-point noise', async () => {
    const el = await mount<DsRangeInput>(
      '<ds-range-input range min="0" max="1" step="0.1" start="0.7" end="0.9"></ds-range-input>',
    );

    expect(el.value).toBe('0.7,0.9');
  });

  it('marks the last step with a tick when the step is a fraction', async () => {
    const el = await mount<DsRangeInput>(
      '<ds-range-input range min="0" max="0.3" step="0.1" start="0.1" end="0.3" ticks></ds-range-input>',
    );
    const ticks = Array.from(el.shadowRoot!.querySelectorAll('.tick'));

    expect(ticks.map((tick) => tick.classList.contains('tick--within'))).toEqual([false, true, true, true]);
  });

  it('points the shown value at both thumbs', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range show-value></ds-range-input>');

    expect(el.shadowRoot!.querySelector('output')?.getAttribute('for')).toBe('thumb-0 thumb-1');
  });

  it('labels the group of thumbs with the field label', async () => {
    const el = await mount<DsRangeInput>('<ds-range-input range label="Price"></ds-range-input>');

    expect(el.shadowRoot!.querySelector('[role="group"]')?.getAttribute('aria-label')).toBe('Price');
  });
});
