import { useEffect, useState } from 'react';
import { ACCENT_PRESETS, type AccentPreset } from '../utils/color';

export function useAccent() {
  const [accent, setAccentState] = useState<AccentPreset>(() => {
    const defaultAccent = ACCENT_PRESETS.find((preset) => preset.id === 'cobalt') ?? ACCENT_PRESETS[0];
    if (typeof window === 'undefined') return defaultAccent;
    const storedId = window.localStorage.getItem('aa-accent');
    return ACCENT_PRESETS.find((preset) => preset.id === storedId) ?? defaultAccent;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', accent.hex);
    root.style.setProperty('--accent-rgb', accent.rgb);
    window.localStorage.setItem('aa-accent', accent.id);
  }, [accent]);

  const setAccentById = (id: string) => {
    const found = ACCENT_PRESETS.find((p) => p.id === id);
    if (found) setAccentState(found);
  };

  return { accent, accents: ACCENT_PRESETS, setAccentById };
}
