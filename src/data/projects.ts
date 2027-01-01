export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  displayTitle: string;
  tag: string;
  year: string;
  category: string;
  summary: string;
  organization: string;
  scope: string;
  coverImage: string;
  detailImages: string[];
  liveUrl: string;
  liveLabel: string;
  additionalLinks: ProjectLink[];
  overview: string;
  briefHeading: string;
  briefSubheading: string;
  briefParagraphs: string[];
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: '01',
    slug: 'viva-technologies',
    title: 'Viva Technologies',
    displayTitle: 'VIVA TECHNOLOGIES',
    tag: 'Est. 2007',
    year: 'Est. 2007',
    category: 'Corporate Website · Digital Ecosystem',
    summary:
      'A unified digital presence connecting educational services, technology solutions and professional training.',
    organization: 'Viva Technologies Initiative',
    scope: 'Corporate Website · Digital Ecosystem',
    coverImage: '/images/project-viva-tech.webp',
    detailImages: ['/images/raw-viva24.webp'],
    liveUrl: 'https://viva24.in/',
    liveLabel: 'Visit viva24.in',
    additionalLinks: [
      { label: 'About Viva Technologies', url: 'https://viva24.in/about-us' },
      { label: 'Leadership & Management', url: 'https://viva24.in/management' },
      { label: 'Learning Hub & Resources', url: 'https://viva24.in/resources' },
    ],
    overview:
      'Viva Technologies is an ISO-certified technology and education institution based in Gwalior, serving learners and organizations for over 18 years.',
    briefHeading: 'The ecosystem',
    briefSubheading: 'One digital gateway for education and technology.',
    briefParagraphs: [
      'As the flagship digital initiative of Viva Technologies, viva24.in brings together computer education, AI and emerging tech programmes, coding tracks, university-affiliated degrees, competitive preparation, and business services under one accessible platform.',
      'The platform also hosts an interactive Learning Hub featuring MCQs, daily quizzes, typing practice tools, admission workflows, and direct links to every specialized academy and portal across the Viva group.',
    ],
    highlights: [
      'Unified entry point connecting 10+ specialized portals and academies',
      'Interactive resource hub with quizzes, typing tools, and study guides',
      'Rated 4.7/5 across Google & Justdial over 18+ years of operation',
    ],
  },
  {
    id: '02',
    slug: 'vivatech-marketplace',
    title: 'VivaTech Website Marketplace',
    displayTitle: 'VIVATECH MARKETPLACE',
    tag: 'Live Directory',
    year: 'Live Directory',
    category: 'Web Development · Digital Products',
    summary:
      'A marketplace and live product directory spanning ready-to-launch websites and management tools for businesses across industries.',
    organization: 'Viva Technologies Initiative',
    scope: 'Web Development · Digital Products',
    coverImage: '/images/project-marketplace.webp',
    detailImages: ['/images/raw-services.webp'],
    liveUrl: 'https://services.viva24.in/',
    liveLabel: 'Explore Live Directory',
    additionalLinks: [
      { label: 'CampusCore School Suite', url: 'https://services.viva24.in/?item=solution%3Acampuscore-sms' },
      { label: 'Viva Mart E-Commerce', url: 'https://shop.viva24.in/' },
      { label: 'GitHub — Viva Technologies', url: 'https://github.com/vivatechgwl' },
    ],
    overview:
      'Built to showcase Viva Technologies’ digital web solutions, pairing ready-to-launch website templates with industry-specific management systems.',
    briefHeading: 'The product directory',
    briefSubheading: 'From ready-to-launch templates to live business portals.',
    briefParagraphs: [
      'Viva Technologies’ live digital product directory (services.viva24.in) organizes real-world client websites and modular software concepts across 11 industries including healthcare, real estate, construction, retail, education, jewellery, and electricals.',
      'Alongside the 127+ website templates offered by the organization, the live directory spotlights 7 active business websites and 6 management solutions—including DealerFlow DMS, LedgerPulse Billing & ERP, CampusCore School Suite, PipelineHQ CRM, DiagnoGrid Lab Portal, and ShiftPulse Attendance & HR.',
    ],
    highlights: [
      'Live directory showcasing 7 deployed business websites and 6 software suites',
      'Spans 11 distinct industries using lightweight modern edge architecture',
      'Built on Cloudflare Workers/Pages, D1 SQLite, vanilla JS, and responsive UI',
    ],
  },
  {
    id: '03',
    slug: 'viva-digital-campus',
    title: 'Viva Digital Campus',
    displayTitle: 'DIGITAL CAMPUS',
    tag: 'Active Suite',
    year: 'Active Suite',
    category: 'EdTech · Management Software',
    summary:
      'An integrated digital ecosystem supporting institutional administration, admissions, academic tracking, library operations and verification.',
    organization: 'Viva Technologies Initiative',
    scope: 'EdTech · Management Software',
    coverImage: '/images/project-digital-campus.webp',
    detailImages: ['/images/raw-verify-portal.webp', '/images/raw-student-portal.webp'],
    liveUrl: 'https://cpct.viva24.in/student',
    liveLabel: 'Open Student Portal',
    additionalLinks: [
      { label: 'Certificate Verification Portal', url: 'https://verify.viva24.in/' },
      { label: 'Smart Class Portal', url: 'https://classroom.viva24.in/' },
      { label: 'Online Admission Portal', url: 'https://viva24.in/admission' },
    ],
    overview:
      'Proprietary institutional, student, and credential-verification portals engineered to streamline everyday academic operations at Viva Technologies.',
    briefHeading: 'The campus stack',
    briefSubheading: 'Coordinating students, faculty, and verified credentials.',
    briefParagraphs: [
      'Viva Digital Campus brings together day-to-day educational workflows across dedicated public portals: the Student Portal (viva24.in/student) organizes notes, books, presentations, videos, timed tests, performance analytics, leaderboards, and downloadable PDF reports by class and subject.',
      'The Certificate Verification Portal (verify.viva24.in) operates as Viva Technologies’ Certificate Authority lookup, enabling instant serial-number verification and authenticated record downloads alongside CampusCore’s school management suite.',
    ],
    highlights: [
      'Dedicated Student Portal with organized study material and timed assessments',
      'Serial-number Certificate Authority lookup at verify.viva24.in',
      'Unified institutional administration, admissions, and academic tracking',
    ],
  },
  {
    id: '04',
    slug: 'e-commerce-platform',
    title: 'E-Commerce Platform',
    displayTitle: 'E-COMMERCE',
    tag: 'E-Commerce Platform',
    year: 'Latest',
    category: 'E-Commerce · Digital Retail',
    summary:
      'A modern e-commerce platform connecting local businesses and regional buyers with a curated online marketplace.',
    organization: 'Viva Technologies Initiative',
    scope: 'E-Commerce · Digital Retail',
    coverImage: '/images/project-viva-mart.webp',
    detailImages: ['/images/raw-viva-mart.webp'],
    liveUrl: 'https://shop.viva24.in/',
    liveLabel: 'Visit Viva Mart',
    additionalLinks: [
      { label: 'Kitchen House', url: 'https://kitchen.viva24.in/' },
      { label: 'Purple Impressions', url: 'https://purple.viva24.in/' },
      { label: 'JMD Creations', url: 'https://jmdcreations.in/' },
    ],
    overview:
      'A modern multi-brand e-commerce platform designed to help local businesses showcase products and enable seamless regional online shopping.',
    briefHeading: 'The marketplace',
    briefSubheading: 'Connecting local products with a growing digital audience.',
    briefParagraphs: [
      'Hosted at shop.viva24.in, Viva Mart brings curated retail categories and individual brand storefronts together in one responsive shopping experience.',
      'The platform supports a diverse network of local merchants, with storefronts for Kitchen House, Purple Impressions, JMD Creations, and other regional businesses across food, fashion, and lifestyle products.',
    ],
    highlights: [
      'Curated marketplace connecting regional businesses with online buyers',
      'Dedicated brand storefronts for multiple product categories',
      'Responsive, mobile-first shopping experience for local commerce',
    ],
  },
];
