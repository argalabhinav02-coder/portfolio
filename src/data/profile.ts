export interface SocialLink {
  id: 'instagram' | 'facebook' | 'youtube' | 'github';
  label: string;
  url: string;
}

export interface OrgStat {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  source: string;
}

export const PROFILE = {
  name: 'Abhinav Argal',
  wordmark: 'ABHINAV ARGAL',
  title: 'Chief Executive Officer, Viva Technologies',
  shortTitle: 'CEO, Viva Technologies',
  heroDescription:
    'Technology leader & digital innovator building meaningful digital experiences and intelligent solutions for the future.',
  location: 'Gwalior, Madhya Pradesh, India',
  cityLabel: 'GWALIOR',
  timeZone: 'Asia/Kolkata',
  address: '53, Mayur Market, Thatipur, Gwalior, Madhya Pradesh, India',
  email: 'vivatechgwl@gmail.com',
  phone: '+91 94257-01888',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=918962087556&text=Hello',
  website: 'https://viva24.in/',
  websiteLabel: 'viva24.in',
  portrait: '/images/abhinav-avatar.webp',
  aboutHeadline:
    "I'm Abhinav Argal, Chief Executive Officer at Viva Technologies. My work focuses on bringing technology, education and innovation together to create meaningful digital solutions.",
  aboutBody:
    'At Viva Technologies, I help drive technological innovation and digital transformation across our educational and business ecosystem. From institutional platforms to digital learning experiences and modern web solutions, my focus is on making technology practical, accessible and impactful.',
  ecosystemLabel: 'VIVA TECHNOLOGIES ECOSYSTEM',
  statsCaption: 'Organization statistics — Viva Technologies',
  stats: [
    {
      value: 127,
      suffix: '+',
      label: 'Website Templates',
      source: 'Viva Technologies',
    },
    {
      value: 18,
      suffix: '+',
      label: 'Years of Viva Technologies',
      source: 'Est. 2007',
    },
    {
      value: 4.7,
      suffix: '/5',
      decimals: 1,
      label: 'Organization Rating',
      source: 'Google & Justdial',
    },
  ] as OrgStat[],
  socials: [
    {
      id: 'instagram',
      label: 'Instagram — Viva Technologies',
      url: 'https://www.instagram.com/VivaTechnologies',
    },
    {
      id: 'facebook',
      label: 'Facebook — Viva Technologies',
      url: 'https://www.facebook.com/profile.php?id=61581369623250',
    },
    {
      id: 'youtube',
      label: 'YouTube — Viva Technologies',
      url: 'https://www.youtube.com/@Viva_Technologies',
    },
    {
      id: 'github',
      label: 'GitHub — Viva Technologies',
      url: 'https://github.com/vivatechgwl',
    },
  ] as SocialLink[],
};
