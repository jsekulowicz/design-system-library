import { color } from '../primitive/index.js';
import { semanticLight } from './light.js';

const success = '#6CCB93';
const danger = '#FF6852';
const focusColor = 'rgba(106, 149, 232, 0.45)';

export const semanticDark = {
  ...semanticLight,
  shadow: {
    ...semanticLight.shadow,
    focus: `0 0 0 3px ${focusColor}`,
  },
  color: {
    ...semanticLight.color,
    bg: '#222425',
    'bg-subtle': '#2B2D2E',
    'bg-muted': '#363839',
    'bg-inverse': color.ink[1000],
    backdrop: color.alpha.blackBackdrop,
    fg: color.ink[900],
    'fg-muted': color.ink[600],
    'fg-subtle': '#939397',
    'fg-inverse': color.ink[0],
    accent: '#6A95E8',
    'accent-hover': '#5A84D4',
    'accent-active': color.cobalt[500],
    'accent-fg': color.ink[0],
    'accent-subtle': 'rgba(74, 114, 204, 0.18)',
    'accent-text': '#8DAEEE',
    border: color.alpha.paperHairline,
    'border-strong': color.ink[300],
    'border-subtle': color.alpha.paperSubtle,
    focus: focusColor,
    'success-subtle': 'rgba(31, 122, 72, 0.22)',
    success,
    'success-text': success,
    'success-fg': color.ink[0],
    'warning-subtle': 'rgba(166, 98, 11, 0.25)',
    'warning-text': '#E7A94B',
    danger,
    'danger-fg': color.ink[0],
    'danger-subtle': 'rgba(178, 26, 10, 0.22)',
    'danger-text': danger,
    'progress-track': 'transparent',
    'progress-outline': color.ink[600],
    'chart-1': '#7AA3F5',
    'chart-2': '#50D8D4',
    'chart-3': '#F7A53E',
    'chart-4': '#F472B6',
    'chart-5': '#70E380',
    'chart-6': '#B995FF',
    'chart-7': '#94A3B8',
    'chart-8': '#FB7185',
  },
} as const;
