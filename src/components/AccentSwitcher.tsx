import { useState } from 'react';
import type { AccentPreset } from '../utils/color';

interface AccentSwitcherProps {
  accents: AccentPreset[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function AccentSwitcher({ accents, activeId, onSelect }: AccentSwitcherProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activePreset = accents.find((p) => p.id === activeId) ?? accents[0];

  return (
    <div className={`accent-switcher ${mobileOpen ? 'is-mobile-open' : ''}`} role="group" aria-label="Accent color">
      <div className="accent-switcher__list">
        {accents.map((preset) => {
          const isActive = preset.id === activeId;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                onSelect(preset.id);
                setMobileOpen(false);
              }}
              className={`accent-swatch ${isActive ? 'is-active' : ''}`}
              style={{ backgroundColor: preset.hex }}
              aria-label={`Set accent color to ${preset.name}`}
              aria-pressed={isActive}
              title={preset.name}
            />
          );
        })}
      </div>

      <button
        type="button"
        className="accent-switcher__toggle"
        onClick={() => setMobileOpen((v) => !v)}
        aria-label={`Toggle accent color picker (current: ${activePreset.name})`}
        aria-expanded={mobileOpen}
      >
        <span className="accent-swatch is-active" style={{ backgroundColor: activePreset.hex }} aria-hidden="true" />
      </button>
    </div>
  );
}
