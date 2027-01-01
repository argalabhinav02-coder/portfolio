export const EASINGS = {
  linkOut: 'power3.out',
  reveal: 'power4.out',
  spring: 'back.out(1.7)',
  smooth: 'expo.out',
  snappy: 'power2.out',
} as const;

export const TIMINGS = {
  navTransition: 0.35,
  charDuration: 0.72,
  charStagger: 0.022,
  blurDuration: 0.75,
  blurStagger: 0.028,
  cardDuration: 0.85,
  cardStagger: 0.12,
  scrambleDuration: 0.65,
  countDuration: 1.5,
} as const;
