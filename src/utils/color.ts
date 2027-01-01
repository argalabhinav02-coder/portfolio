export interface AccentPreset {
  id: string;
  name: string;
  hex: string;
  rgb: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'crimson', name: 'Crimson', hex: '#d80621', rgb: '216, 6, 33' },
  { id: 'cobalt', name: 'Cobalt', hex: '#2f6bff', rgb: '47, 107, 255' },
  { id: 'emerald', name: 'Emerald', hex: '#14b87a', rgb: '20, 184, 122' },
  { id: 'violet', name: 'Violet', hex: '#8b5cf6', rgb: '139, 92, 246' },
  { id: 'magenta', name: 'Magenta', hex: '#e5246f', rgb: '229, 36, 111' },
];

export function hexToRgbString(hex: string): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r}, ${g}, ${b}`;
}
