export const color = {
  ink: {
    0: '#0B0B0C',
    50: '#1A1A1C',
    100: '#2B2B2E',
    200: '#3F3F43',
    300: '#56565B',
    400: '#69696C',
    500: '#86868A',
    600: '#A6A6A9',
    700: '#C5C5C7',
    800: '#E2E2E3',
    900: '#F2EFEA',
    1000: '#FAF8F5',
  },
  vermilion: {
    100: '#FBEAE7',
    300: '#F1988C',
    500: '#E2341D',
    600: '#C12613',
    700: '#9A1B0C',
  },
  cobalt: {
    100: '#E8EEF9',
    300: '#95AEDD',
    500: '#456ECB',
    600: '#3860B8',
    700: '#2750A2',
  },
  success: {
    100: '#E4F1EA',
    500: '#1F7A48',
  },
  warning: {
    100: '#FBF0DA',
    500: '#9F5E0B',
    600: '#9A5B0A',
  },
  danger: {
    100: '#FBE7E4',
    500: '#B21A0A',
  },
  alpha: {
    inkHairline: 'rgba(11, 11, 12, 0.12)',
    inkSubtle: 'rgba(11, 11, 12, 0.06)',
    paperHairline: 'rgba(242, 239, 234, 0.14)',
    paperSubtle: 'rgba(242, 239, 234, 0.06)',
    focusRing: 'rgba(74, 114, 204, 0.35)',
    dangerFocusRing: 'rgba(178, 26, 10, 0.3)',
    inkBackdrop: 'rgba(15, 23, 42, 0.55)',
    blackBackdrop: 'rgba(0, 0, 0, 0.6)',
  },
} as const;

export type ColorTokens = typeof color;
