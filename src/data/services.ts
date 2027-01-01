export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  previewLabel: string;
}

export interface TechOrbitItem {
  name: string;
  shortLabel: string;
  accent: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Website & Digital Experiences',
    description:
      'Modern, responsive websites and digital interfaces designed around usability, performance and brand identity.',
    previewLabel: 'WEB',
  },
  {
    number: '02',
    title: 'Software & Business Solutions',
    description:
      'Digital platforms and institutional management systems that simplify complex business operations.',
    previewLabel: 'SYSTEMS',
  },
  {
    number: '03',
    title: 'Educational Technology',
    description:
      'Technology-enabled learning experiences, online assessments and integrated academic platforms.',
    previewLabel: 'EDTECH',
  },
  {
    number: '04',
    title: 'Digital Transformation',
    description:
      'Helping organizations adopt modern technology, improve workflows and develop scalable digital ecosystems.',
    previewLabel: 'SCALE',
  },
];

/* Verified technologies referenced across Viva Technologies' live sites, GitHub & curriculum */
export const TECH_ORBIT_ITEMS: TechOrbitItem[] = [
  { name: 'HTML5', shortLabel: 'H5', accent: '#E34F26' },
  { name: 'CSS3', shortLabel: 'C3', accent: '#264DE4' },
  { name: 'JavaScript', shortLabel: 'JS', accent: '#E6B800' },
  { name: 'Python', shortLabel: 'Py', accent: '#3776AB' },
  { name: 'Cloudflare', shortLabel: 'CF', accent: '#F38020' },
  { name: 'SQLite D1', shortLabel: 'D1', accent: '#0F766E' },
  { name: 'AI & ML', shortLabel: 'AI', accent: '#8B5CF6' },
  { name: 'GitHub', shortLabel: 'GH', accent: '#181717' },
];
