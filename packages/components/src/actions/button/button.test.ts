import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { DsButton } from './button.js';
import { buttonStyles } from './button.styles.js';
import { DsForm } from '../../forms/form/form.js';
import './define.js';
import '../../forms/form/define.js';
import { mount, resetTestDom } from '../../test-utils/mount.js';

beforeAll(() => {
  if (!customElements.get('ds-button')) {
    customElements.define('ds-button', DsButton);
  }
  if (!customElements.get('ds-form')) {
    customElements.define('ds-form', DsForm);
  }
});

beforeEach(() => {
  resetTestDom();
});

describe('<ds-button>', () => {
  it('defaults to primary/md button type', async () => {
    const el = await mount<DsButton>('<ds-button>Go</ds-button>');
    expect(el.variant).toBe('primary');
    expect(el.size).toBe('md');
    expect(el.type).toBe('button');
    expect(el.square).toBe(false);
  });

  it('reflects square for icon-only sizing', async () => {
    const el = await mount<DsButton>('<ds-button square label="Search">*</ds-button>');
    expect(el.square).toBe(true);
    expect(el.hasAttribute('square')).toBe(true);
  });

  it('emits ds-click on activation and respects disabled', async () => {
    const el = await mount<DsButton>('<ds-button>Go</ds-button>');
    const events: Event[] = [];
    el.addEventListener('ds-click', (event) => events.push(event));
    el.shadowRoot!.querySelector('button')!.click();
    expect(events).toHaveLength(1);
    el.disabled = true;
    await el.updateComplete;
    el.shadowRoot!.querySelector('button')!.click();
    expect(events).toHaveLength(1);
  });

  it('submits the host form when type=submit', async () => {
    document.body.innerHTML = '<form><ds-button type="submit">Send</ds-button></form>';
    const form = document.querySelector('form')!;
    const btn = form.querySelector('ds-button') as DsButton;
    await btn.updateComplete;
    let submitted = false;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitted = true;
    });
    btn.shadowRoot!.querySelector('button')!.click();
    expect(submitted).toBe(true);
  });

  it('resets the host form when type=reset', async () => {
    document.body.innerHTML =
      '<form><input name="email" value="a@b.com"/><ds-button type="reset">Reset</ds-button></form>';
    const form = document.querySelector('form')!;
    const btn = form.querySelector('ds-button') as DsButton;
    await btn.updateComplete;
    const resetSpy = vi.spyOn(form, 'reset');

    btn.shadowRoot!.querySelector('button')!.click();

    expect(resetSpy).toHaveBeenCalledTimes(1);
  });

  it('submits the native form around the ds-form it sits in', async () => {
    document.body.innerHTML =
      '<form><ds-form><ds-button slot="actions" type="submit">Send</ds-button></ds-form></form>';
    const btn = document.querySelector('ds-button') as DsButton;
    await btn.updateComplete;
    const submitSpy = vi.spyOn(document.querySelector('form')!, 'requestSubmit');

    btn.shadowRoot!.querySelector('button')!.click();

    expect(submitSpy).toHaveBeenCalledTimes(1);
  });

  it('emits ds-click for reset buttons even when no form exists', async () => {
    const el = await mount<DsButton>('<ds-button type="reset">Reset</ds-button>');
    const events: Event[] = [];
    el.addEventListener('ds-click', (event) => events.push(event));

    el.shadowRoot!.querySelector('button')!.click();

    expect(events).toHaveLength(1);
  });

  it('announces a toggle as pressed on the internal button, not the host', async () => {
    const el = await mount<DsButton>('<ds-button aria-pressed="true">Weekly</ds-button>');
    const button = el.shadowRoot!.querySelector('button') as HTMLButtonElement;

    expect(button.getAttribute('aria-pressed')).toBe('true');
    el.ariaPressedAttr = 'false';
    await el.updateComplete;
    expect(button.getAttribute('aria-pressed')).toBe('false');
  });

  it('leaves aria-pressed off a button that is not a toggle', async () => {
    const el = await mount<DsButton>('<ds-button>Save</ds-button>');

    expect(el.shadowRoot!.querySelector('button')!.hasAttribute('aria-pressed')).toBe(false);
  });

  it('renders loading affordance and busy aria attributes', async () => {
    const el = await mount<DsButton>('<ds-button loading>Wait</ds-button>');
    const button = el.shadowRoot!.querySelector('button') as HTMLButtonElement;

    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(el.shadowRoot!.querySelector('.spinner')).not.toBeNull();
  });

  it('keeps every slot in the same in-flow wrapper whether or not it is loading', async () => {
    const el = await mount<DsButton>('<ds-button><span slot="leading">icon</span>Wait</ds-button>');
    function getSlotNames(): (string | null)[] {
      return Array.from(el.shadowRoot!.querySelectorAll('.content slot')).map((slot) => slot.getAttribute('name'));
    }

    expect(getSlotNames()).toEqual(['leading', null, 'trailing']);

    el.loading = true;
    await el.updateComplete;

    expect(getSlotNames()).toEqual(['leading', null, 'trailing']);
    expect(el.shadowRoot!.querySelector('.content')!.className).toContain('is-transparent');
  });

  it('hides the label under the spinner with opacity, so the loading button keeps its accessible name', async () => {
    const el = await mount<DsButton>('<ds-button loading>Saving...</ds-button>');

    expect(el.shadowRoot!.querySelector('.content')!.classList.contains('is-hidden')).toBe(false);
    expect(buttonStyles.cssText).toMatch(/\.is-transparent\s*{\s*opacity:\s*0;\s*}/s);
  });

  it('renders the spinner as an overlay that stays out of the flex row', async () => {
    const el = await mount<DsButton>('<ds-button loading>Wait</ds-button>');

    const overlay = el.shadowRoot!.querySelector('.loading-overlay');
    expect(overlay).not.toBeNull();
    expect(overlay!.querySelector('.spinner')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.content .spinner')).toBeNull();
    expect(buttonStyles.cssText).toMatch(/\.loading-overlay\s*{[^}]*position:\s*absolute/s);
    expect(buttonStyles.cssText).toMatch(/\.btn\s*{[^}]*position:\s*relative/s);
  });

  it('keeps the spinner in flow with a loading label so the wider state sets the width', async () => {
    const el = await mount<DsButton>('<ds-button loading loading-label="Saving...">Save</ds-button>');

    expect(el.shadowRoot!.querySelector('.loading-overlay')).toBeNull();
    expect(el.shadowRoot!.querySelector('.labels .spinner')).not.toBeNull();
  });

  it('sizes the in-flow spinner like a default leading icon so the label holds still', () => {
    expect(buttonStyles.cssText).toMatch(/\.stack-item \.spinner\s*{[^}]*--ds-spinner-size:\s*1\.125rem/s);
  });

  it('reserves the spinner while idle once loading-label is set', async () => {
    const el = await mount<DsButton>('<ds-button loading-label="Saving...">Save</ds-button>');
    const spinner = el.shadowRoot!.querySelector('.spinner') as SVGElement;

    expect(spinner).not.toBeNull();
    expect(spinner.classList.contains('is-hidden')).toBe(true);
  });

  it('swaps to the loading label and hides the idle twin from assistive tech', async () => {
    const el = await mount<DsButton>('<ds-button loading-label="Saving...">Save</ds-button>');
    function getStackedLabels(): Element[] {
      return Array.from(el.shadowRoot!.querySelectorAll('.labels .stack-item'));
    }

    expect(getStackedLabels()).toHaveLength(2);
    expect(getStackedLabels()[1]!.getAttribute('aria-hidden')).toBe('true');
    expect(getStackedLabels()[0]!.getAttribute('aria-hidden')).toBeNull();

    el.loading = true;
    await el.updateComplete;

    expect(getStackedLabels()[0]!.getAttribute('aria-hidden')).toBe('true');
    expect(getStackedLabels()[1]!.getAttribute('aria-hidden')).toBeNull();
    expect(getStackedLabels()[1]!.textContent).toContain('Saving...');
  });

  it('renders bare slots when no loading affordance is in play', async () => {
    const el = await mount<DsButton>('<ds-button>Save</ds-button>');

    expect(el.shadowRoot!.querySelector('.stack')).toBeNull();
    expect(el.shadowRoot!.querySelector('.spinner')).toBeNull();
  });

  it('moves the primary background away from its text on hover and press, so the contrast grows', () => {
    expect(buttonStyles.cssText).toContain('--ds-button-bg: var(--ds-color-accent)');
    expect(buttonStyles.cssText).toContain('--ds-button-fg: var(--ds-color-accent-fg)');
    expect(buttonStyles.cssText).toContain('--ds-button-away-from-fg: oklch(from var(--ds-button-fg) calc(1 - l) 0 0)');
    expect(buttonStyles.cssText).toMatch(
      /--ds-button-bg-hover:\s*color-mix\(\s*in oklab,\s*var\(--ds-button-bg\) 88%,\s*var\(--ds-button-away-from-fg\)/s,
    );
    expect(buttonStyles.cssText).toMatch(
      /--ds-button-bg-active:\s*color-mix\(\s*in oklab,\s*var\(--ds-button-bg\) 78%,\s*var\(--ds-button-away-from-fg\)/s,
    );
  });

  it('keeps the existing primary tint properties as compatibility aliases', () => {
    expect(buttonStyles.cssText).toContain('--ds-button-solid: var(--ds-button-bg)');
    expect(buttonStyles.cssText).toContain('--ds-button-solid-hover: var(--ds-button-bg-hover)');
    expect(buttonStyles.cssText).toContain('--ds-button-solid-active: var(--ds-button-bg-active)');
    expect(buttonStyles.cssText).toContain('--ds-button-on-solid: var(--ds-button-fg)');
  });

  it('makes semantic colors populate the public background palette', () => {
    expect(buttonStyles.cssText).toMatch(
      /:host\(\[color='success'\]\)[^{]*{[^}]*--ds-button-bg:\s*var\(--ds-color-success\)[^}]*--ds-button-bg-hover:\s*var\(--ds-color-success\)[^}]*--ds-button-bg-active:\s*var\(--ds-color-success\)/s,
    );
    expect(buttonStyles.cssText).toMatch(
      /:host\(\[color='danger'\]\)[^{]*{[^}]*--ds-button-bg:\s*var\(--ds-color-danger\)[^}]*--ds-button-bg-hover:\s*var\(--ds-color-danger\)[^}]*--ds-button-bg-active:\s*var\(--ds-color-danger\)/s,
    );
  });

  it.each(['success', 'danger'])(
    'gives every variant of a %s button one color, because two shades of it look like a mistake',
    (tone) => {
      const palette = new RegExp(`:host\\(\\[color='${tone}'\\]\\) {([^}]*)}`).exec(buttonStyles.cssText)?.[1];

      expect(palette).toContain(`--ds-button-bg: var(--ds-color-${tone});`);
      expect(palette).toContain(`--ds-button-line: var(--ds-color-${tone});`);
      expect(palette).toContain(`--ds-button-text: var(--ds-color-${tone});`);
    },
  );
});

describe('<ds-button href>', () => {
  it('renders an anchor instead of a button so a wrapper link is unnecessary', async () => {
    const el = await mount<DsButton>('<ds-button href="/login">Log in</ds-button>');
    const anchor = el.shadowRoot!.querySelector('a');

    expect(el.shadowRoot!.querySelector('button')).toBeNull();
    expect(anchor).not.toBeNull();
    expect(anchor!.getAttribute('href')).toBe('/login');
    expect(anchor!.getAttribute('part')).toBe('button');
    expect(anchor!.classList.contains('btn')).toBe(true);
  });

  it('exposes exactly one focusable element so the link is a single tab stop', async () => {
    const el = await mount<DsButton>('<ds-button href="/login">Log in</ds-button>');
    const focusable = el.shadowRoot!.querySelectorAll('a, button');

    expect(focusable).toHaveLength(1);
  });

  it('forwards target and rel', async () => {
    const el = await mount<DsButton>('<ds-button href="/x" target="_blank" rel="noopener">Go</ds-button>');
    const anchor = el.shadowRoot!.querySelector('a')!;

    expect(anchor.getAttribute('target')).toBe('_blank');
    expect(anchor.getAttribute('rel')).toBe('noopener');
  });

  it('omits blank target and rel instead of rendering them empty', async () => {
    const el = await mount<DsButton>('<ds-button href="/x" target="" rel="">Go</ds-button>');
    const anchor = el.shadowRoot!.querySelector('a')!;

    expect(anchor.hasAttribute('target')).toBe(false);
    expect(anchor.hasAttribute('rel')).toBe(false);
  });

  it('focuses the anchor', async () => {
    const el = await mount<DsButton>('<ds-button href="/login">Log in</ds-button>');

    el.focus();

    expect(el.shadowRoot!.activeElement).toBe(el.shadowRoot!.querySelector('a'));
  });

  it('keeps the loading affordances a plain button has', async () => {
    const el = await mount<DsButton>('<ds-button href="/x" loading loading-label="Loading...">Go</ds-button>');

    expect(el.shadowRoot!.querySelector('a .labels')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('a')!.getAttribute('aria-busy')).toBe('true');
  });

  it('marks a disabled link and swallows its activation', async () => {
    const el = await mount<DsButton>('<ds-button href="/x" disabled>Go</ds-button>');
    const anchor = el.shadowRoot!.querySelector('a')!;
    const clicked = vi.fn();
    el.addEventListener('ds-click', clicked);

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    anchor.dispatchEvent(event);

    expect(anchor.getAttribute('aria-disabled')).toBe('true');
    expect(event.defaultPrevented).toBe(true);
    expect(clicked).not.toHaveBeenCalled();
  });

  it('never submits a surrounding form, even when type says submit', async () => {
    const el = await mount<HTMLFormElement>('<form><ds-button href="/x" type="submit">Go</ds-button></form>').then(
      (form) => form.querySelector('ds-button') as DsButton,
    );
    const submit = vi.fn((event: Event) => event.preventDefault());
    el.closest('form')!.addEventListener('submit', submit);

    el.shadowRoot!.querySelector('a')!.click();

    expect(submit).not.toHaveBeenCalled();
  });
});
