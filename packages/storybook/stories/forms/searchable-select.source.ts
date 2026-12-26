import type { SelectOption } from '@jsekulowicz/ds-components/select';
import { buildLitSource, buildRowsSource } from '../shared/lit-source';

const fields = {
  discipline: { label: 'Discipline', placeholder: 'Pick a discipline', search: 'disciplines', icon: 'squares-2x2' },
  country: { label: 'Country', placeholder: 'Select a country', search: 'countries', icon: 'magnifying-glass' },
  countries: { label: 'Countries', placeholder: 'Select countries', search: 'countries', icon: 'magnifying-glass' },
  topic: { label: 'Help topic', placeholder: 'Pick a topic', search: 'topics', icon: '' },
};

const FILTER_SOURCE = `function onSearch(event: CustomEvent<{ query: string }>) {
  const field = event.currentTarget as DsSearchableSelect;
  const query = event.detail.query.toLowerCase();
  field.options = options.filter((option) => option.label.toLowerCase().includes(query));
}`;

function buildIcons(icon: string, options: SelectOption[]): string[] {
  const glyphs = options.flatMap((option) => (option.icon ? [`icon/${option.icon.name}`] : []));
  return icon ? ['icon/define', `icon/${icon}`, ...glyphs] : [];
}

export function buildSearchSource(kind: keyof typeof fields, choices: SelectOption[], attributes = ''): string {
  const { label, placeholder, search, icon } = fields[kind];
  const options = choices.slice(0, 4);
  const leading = icon ? `\n    <ds-icon slot="leading" name="${icon}"></ds-icon>\n  ` : '';
  return buildLitSource({
    imports: ['searchable-select/define', ...buildIcons(icon, options)],
    declarations: [
      "import type { DsSearchableSelect } from '@jsekulowicz/ds-components/searchable-select';",
      buildRowsSource('options', options),
      FILTER_SOURCE,
    ],
    markup: `  <ds-searchable-select
    label="${label}"
    placeholder="${placeholder}"
    search-placeholder="Search ${search}..."${attributes ? `\n    ${attributes}` : ''}
    .options=\${options}
    @ds-search=\${onSearch}
  >${leading}</ds-searchable-select>`,
  });
}

export function buildLoadingSource(): string {
  return buildLitSource({
    imports: ['searchable-select/define', ...buildIcons('magnifying-glass', [])],
    markup: `  <ds-searchable-select label="Country" placeholder="Loading options..." loading>
    <ds-icon slot="leading" name="magnifying-glass"></ds-icon>
  </ds-searchable-select>`,
  });
}
