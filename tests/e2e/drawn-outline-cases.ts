export type Edge = 'top' | 'right' | 'bottom' | 'left';

export interface DrawnOutlineCase {
  part: string;
  story: string;
  keys: string[];
  region: string;
  edges: Edge[];
  outset?: number;
}

const allEdges: Edge[] = ['top', 'right', 'bottom', 'left'];
const edgesOutsideTheBottomFade: Edge[] = ['top', 'right', 'left'];

export const drawnOutlineCases: DrawnOutlineCase[] = [
  {
    part: 'a scrolling dialog body',
    story: 'overlays-dialog--scrolling-body',
    keys: ['Tab', 'Enter', 'Tab'],
    region: 'ds-dialog [part="body"]',
    edges: edgesOutsideTheBottomFade,
  },
  {
    part: 'a scrolling drawer body',
    story: 'overlays-drawer--scrolling-body',
    keys: ['Tab', 'Enter', 'Tab'],
    region: 'ds-drawer [part="body"]',
    edges: edgesOutsideTheBottomFade,
  },
  {
    part: 'a scrolling page',
    story: 'layout-scrollablepage--without-header',
    keys: ['Tab'],
    region: 'ds-scrollable-page .scroller',
    edges: allEdges,
  },
  {
    part: 'the main region of a page shell',
    story: 'layout-pageshell--overflowing-main',
    keys: ['Tab', 'Tab', 'Tab', 'Tab'],
    region: 'ds-page-shell .main-scroller',
    edges: allEdges,
  },
  {
    part: 'a table body under a sticky header',
    story: 'data-display-table--scroll-body-with-pagination',
    keys: ['Tab'],
    region: 'ds-table .scroll',
    edges: allEdges,
    outset: 1,
  },
  {
    part: 'a table body with pinned columns',
    story: 'data-display-table--pinned-scroll-body',
    keys: ['Tab'],
    region: 'ds-table .scroll',
    edges: allEdges,
    outset: 1,
  },
  {
    part: 'the row of a hidden row action',
    story: 'data-display-table--clickable-rows',
    keys: ['Tab'],
    region: 'ds-table tr.clickable >> nth=0',
    edges: allEdges,
  },
];
