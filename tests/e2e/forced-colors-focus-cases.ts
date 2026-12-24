export interface FocusCase {
  part: string;
  story: string;
  keys: string[];
  outlined: string;
}

export const focusCases: FocusCase[] = [
  { part: 'a link', story: 'actions-link--playground', keys: ['Tab'], outlined: 'ds-link a' },
  { part: 'a button', story: 'actions-button--playground', keys: ['Tab'], outlined: 'ds-button button' },
  { part: 'a navigation item', story: 'navigation-sidenav--basic', keys: ['Tab'], outlined: 'ds-nav-item a' },
  {
    part: 'a navigation group heading',
    story: 'navigation-navgroup--basic',
    keys: ['Tab'],
    outlined: 'ds-nav-group button.heading',
  },
  {
    part: 'a breadcrumb link',
    story: 'navigation-breadcrumb--item-playground',
    keys: ['Tab'],
    outlined: 'ds-breadcrumb-item a',
  },
  { part: 'a tab', story: 'navigation-tabs--playground', keys: ['Tab'], outlined: 'ds-tab' },
  { part: 'a tab panel', story: 'navigation-tabs--playground', keys: ['Tab', 'Tab'], outlined: 'ds-tab-panel' },
  { part: 'a menu item', story: 'navigation-menu--playground', keys: ['Tab'], outlined: 'ds-menu-item' },
  {
    part: 'a table sort button',
    story: 'data-display-table--sortable',
    keys: ['Tab'],
    outlined: 'ds-table-sort-button button',
  },
  {
    part: 'a table page button',
    story: 'data-display-table--standalone-pagination',
    keys: ['Tab'],
    outlined: 'ds-table-pagination button',
  },
  {
    part: 'the box of a hidden checkbox input',
    story: 'forms-checkbox--playground',
    keys: ['Tab'],
    outlined: 'ds-checkbox .control',
  },
  {
    part: 'the circle of a hidden radio input',
    story: 'forms-radio--group',
    keys: ['Tab'],
    outlined: 'ds-radio .control',
  },
  {
    part: 'the frame of a text field',
    story: 'forms-textfield--playground',
    keys: ['Tab'],
    outlined: 'ds-text-field .wrap',
  },
  { part: 'a text area', story: 'forms-textarea--playground', keys: ['Tab'], outlined: 'ds-text-area textarea' },
  { part: 'a select', story: 'forms-select--playground', keys: ['Tab'], outlined: 'ds-select .trigger' },
  {
    part: 'the active option of a select',
    story: 'forms-select--playground',
    keys: ['Tab', 'ArrowDown', 'ArrowDown'],
    outlined: 'ds-select-option[active]',
  },
  {
    part: 'the active tile of a multiple select',
    story: 'forms-select--multiple-preselected',
    keys: ['Tab', 'ArrowLeft'],
    outlined: 'ds-select .tile-focused',
  },
  {
    part: 'the frame of a searchable select',
    story: 'forms-searchableselect--playground',
    keys: ['Tab'],
    outlined: 'ds-searchable-select .trigger',
  },
  {
    part: 'the trigger of an open color picker',
    story: 'forms-colorpicker--playground',
    keys: ['Tab', 'Enter'],
    outlined: 'ds-color-picker .trigger button',
  },
  {
    part: 'a color swatch',
    story: 'forms-colorpicker--playground',
    keys: ['Tab', 'Enter', 'Tab'],
    outlined: 'ds-color-picker-swatch',
  },
  {
    part: 'the custom color input',
    story: 'forms-colorpicker--playground',
    keys: ['Tab', 'Enter', 'Tab', 'Tab'],
    outlined: 'ds-color-picker input[type="color"]',
  },
];
