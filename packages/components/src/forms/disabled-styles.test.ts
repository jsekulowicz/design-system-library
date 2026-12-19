import { describe, expect, it } from 'vitest';

const formStyleSources = import.meta.glob<string>(['./*/*styles.ts', '../shared/*styles.ts'], {
  eager: true,
  query: '?raw',
  import: 'default',
});

describe('the form control styles', () => {
  it('match the :disabled state as well as the attribute, so a control disabled by its fieldset also looks disabled', () => {
    const attributeOnly = Object.entries(formStyleSources)
      .filter(([, source]) => source.includes(':host([disabled])'))
      .map(([path]) => path);

    expect(attributeOnly).toEqual([]);
  });
});
