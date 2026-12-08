/**
 * MASTER THEME FILE
 * 
 * All commonly used colors in the website are defined here.
 * To change any color across the entire website, simply edit the values below.
 * No need to modify individual component files!
 */

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  secondary: string;
  muted: string;

  canvas: string;
  canvasDark: string;
  surface: string;
  surfaceDark: string;

  border: string;
  borderDark: string;

  textHeadings: string;
  textBody: string;
  textMuted: string;

  statusAvailable: string;
  statusAvailableBg: string;
  statusAvailableBorder: string;
  statusAvailableText: string;

  ratingStar: string;

  creative: string;
  creativeGradient: string;
}

export const THEME: ThemeColors = {
  primary: '#635cf7',
  primaryDark: '#4f46e5',
  secondary: '#feac22',
  muted: '#94a3b8',
  creative: '#ec4899',
  creativeGradient: 'linear-gradient(135deg, #635cf7 0%, #9333ea 50%, #ec4899 100%)',

  canvas: '#F8FAFC',
  canvasDark: '#000000',
  surface: '#ffffff',
  surfaceDark: '#0A0A0A',

  border: '#e2e8f0',
  borderDark: 'rgba(255, 255, 255, 0.1)',

  textHeadings: '#0f172a',
  textBody: '#475569',
  textMuted: '#94a3b8',

  statusAvailable: '#10b981',
  statusAvailableBg: '#ecfdf5',
  statusAvailableBorder: '#a7f3d0',
  statusAvailableText: '#047857',

  ratingStar: '#feac22',
};

/**
 * Converts hex color (e.g. #635cf7) to space-separated RGB (e.g. "99 92 247")
 * so Tailwind can support dynamic opacity modifiers like bg-primary/10.
 */
function hexToRgb(hex: string): string {
  if (!hex || !hex.startsWith('#')) return '99 92 247';
  const sanitized = hex.replace('#', '').trim();
  const fullHex = sanitized.length === 3
    ? sanitized.split('').map(c => c + c).join('')
    : sanitized;
  const bigint = parseInt(fullHex, 16);
  if (isNaN(bigint)) return '99 92 247';
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r} ${g} ${b}`;
}

/**
 * Applies all theme colors to document root as CSS variables.
 */
export function applyTheme(colors: ThemeColors = THEME): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  root.style.setProperty('--color-primary', colors.primary);
  root.style.setProperty('--color-primary-rgb', hexToRgb(colors.primary));
  root.style.setProperty('--color-primary-dark', colors.primaryDark);

  root.style.setProperty('--color-secondary', colors.secondary);
  root.style.setProperty('--color-secondary-rgb', hexToRgb(colors.secondary));

  root.style.setProperty('--color-muted', colors.muted);
  root.style.setProperty('--color-muted-rgb', hexToRgb(colors.muted));

  root.style.setProperty('--color-canvas', colors.canvas);
  root.style.setProperty('--color-canvas-rgb', hexToRgb(colors.canvas));
  root.style.setProperty('--color-canvas-dark', colors.canvasDark);
  root.style.setProperty('--color-surface', colors.surface);
  root.style.setProperty('--color-surface-dark', colors.surfaceDark);

  root.style.setProperty('--color-border', colors.border);
  root.style.setProperty('--color-border-dark', colors.borderDark);

  root.style.setProperty('--color-text-headings', colors.textHeadings);
  root.style.setProperty('--color-text-body', colors.textBody);
  root.style.setProperty('--color-text-muted', colors.textMuted);

  root.style.setProperty('--color-status-available', colors.statusAvailable);
  root.style.setProperty('--color-status-available-rgb', hexToRgb(colors.statusAvailable));
  root.style.setProperty('--color-status-available-bg', colors.statusAvailableBg);
  root.style.setProperty('--color-status-available-border', colors.statusAvailableBorder);
  root.style.setProperty('--color-status-available-text', colors.statusAvailableText);

  root.style.setProperty('--color-rating-star', colors.ratingStar);
}

applyTheme();

export default THEME;
