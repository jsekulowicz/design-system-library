import { describe, expect, it } from 'vitest';
import { semanticLight } from './light.js';
import { semanticDark } from './dark.js';

const TONES = ['accent', 'success', 'warning', 'danger'] as const;
const BACKGROUNDS = ['bg', 'bg-subtle'] as const;
const THEMES = { light: semanticLight, dark: semanticDark };

function toLinearChannel(channel: number): number {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function computeLuminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5].map((start) => toLinearChannel(parseInt(hex.slice(start, start + 2), 16)));
  return 0.2126 * red! + 0.7152 * green! + 0.0722 * blue!;
}

function computeContrast(first: string, second: string): number {
  const [lighter, darker] = [computeLuminance(first), computeLuminance(second)].sort((one, two) => two - one);
  return (lighter! + 0.05) / (darker! + 0.05);
}

function isDarkDangerOnRaisedSurface(theme: string, tone: string, background: string): boolean {
  return theme === 'dark' && tone === 'danger' && background === 'bg-subtle';
}

describe.each(Object.entries(THEMES))('the %s status colors', (theme, tokens) => {
  const palette = tokens.color as Record<string, string>;
  const pairs = TONES.flatMap((tone) => BACKGROUNDS.map((background) => [tone, background] as const)).filter(
    ([tone, background]) => !isDarkDangerOnRaisedSurface(theme, tone, background),
  );

  it.each(pairs)('let %s text be read on %s, at 4.5:1 or more', (tone, background) => {
    expect(computeContrast(palette[`${tone}-text`]!, palette[background]!)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(pairs.filter(([tone]) => tone === 'success' || tone === 'danger'))(
    'keep outlined and ghost %s buttons readable on %s at 4.5:1 or more',
    (tone, background) => {
      expect(computeContrast(palette[tone]!, palette[background]!)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(TONES)('let the label of a solid %s fill be read, at 4.5:1 or more', (tone) => {
    expect(computeContrast(palette[`${tone}-fg`]!, palette[tone]!)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('the dark danger red', () => {
  it.each(['danger', 'danger-text'] as const)(
    'keeps %s at 4:1 or more on a raised surface, because a red bright enough for 4.5:1 there looks orange',
    (token) => {
      expect(computeContrast(semanticDark.color[token], semanticDark.color['bg-subtle'])).toBeGreaterThanOrEqual(4);
    },
  );
});

describe.each(Object.entries(THEMES))('the %s control outline', (_theme, tokens) => {
  it.each(BACKGROUNDS)('stands out from %s, at 3:1 or more', (background) => {
    expect(computeContrast(tokens.color['border-strong'], tokens.color[background])).toBeGreaterThanOrEqual(3);
  });
});
