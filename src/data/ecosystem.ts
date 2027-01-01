export interface EcosystemBrand {
  name: string;
  mark: 'globe' | 'layers' | 'graduation' | 'shield' | 'calculator' | 'sparkles' | 'shopping' | 'music';
}

/* Verified Viva Technologies group portals & academies */
export const ECOSYSTEM_BRANDS: EcosystemBrand[] = [
  { name: 'Viva Smart Classes', mark: 'graduation' },
  { name: 'Viva Tally Academy', mark: 'calculator' },
  { name: 'Viva Digital Campus', mark: 'layers' },
  { name: 'Viva Verify Authority', mark: 'shield' },
  { name: 'Viva Abacus', mark: 'sparkles' },
  { name: 'Viva Vedic Maths', mark: 'globe' },
  { name: 'Viva Mart', mark: 'shopping' },
  { name: 'Viva Music Studio', mark: 'music' },
];
