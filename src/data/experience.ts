export interface ExperienceItem {
  label: string;
  role: string;
  organization: string;
  details: string[];
}

/* Primary role verified from viva24.in/management & /about-us.
   Remaining rows present verified core leadership focus areas without inventing dates or prior employers. */
export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    label: 'Current',
    role: 'Chief Executive Officer',
    organization: 'Viva Technologies, Gwalior',
    details: [
      'Driving innovation and technological excellence across the organization',
      'Planning and executing software development and digital campus systems',
    ],
  },
  {
    label: 'Focus 01',
    role: 'Digital Product Strategy',
    organization: 'Web & Management Solutions',
    details: [
      'Live business websites and modular institutional software direction',
      'Practical, accessible digital solutions tailored for regional businesses',
    ],
  },
  {
    label: 'Focus 02',
    role: 'Educational Technology',
    organization: 'Smart Classes & Portals',
    details: [
      'Enhancing learning experiences through structured digital classrooms',
      'Student assessments, study hubs, and authenticated certificate verification',
    ],
  },
  {
    label: 'Focus 03',
    role: 'Digital Transformation',
    organization: 'Operations & Ecosystem',
    details: [
      'Streamlining administrative processes across academic and business units',
      'Aligning modern web technologies with long-term institutional growth',
    ],
  },
];
