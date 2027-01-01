import {
  Globe,
  Layers,
  GraduationCap,
  ShieldCheck,
  Calculator,
  Sparkles,
  ShoppingBag,
  Music,
} from 'lucide-react';
import { ECOSYSTEM_BRANDS, type EcosystemBrand } from '../data/ecosystem';

const ICON_MAP: Record<EcosystemBrand['mark'], typeof Globe> = {
  globe: Globe,
  layers: Layers,
  graduation: GraduationCap,
  shield: ShieldCheck,
  calculator: Calculator,
  sparkles: Sparkles,
  shopping: ShoppingBag,
  music: Music,
};

export function EcosystemMarquee() {
  const repeated = [...ECOSYSTEM_BRANDS, ...ECOSYSTEM_BRANDS];

  return (
    <div className="ecosystem-marquee" aria-label="Viva Technologies digital ecosystem">
      <div className="ecosystem-marquee__track">
        {repeated.map((brand, idx) => {
          const Icon = ICON_MAP[brand.mark];
          return (
            <div key={`${brand.name}-${idx}`} className="ecosystem-marquee__item" aria-hidden={idx >= ECOSYSTEM_BRANDS.length}>
              <span className="ecosystem-marquee__icon">
                <Icon size={20} strokeWidth={1.7} />
              </span>
              <span className="ecosystem-marquee__name">{brand.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
