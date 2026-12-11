export const brand = {
  name: 'EV-MOD',
  tagline: 'Engineered to Outrun',
  email: 'hello@ev-mod.example',
  phone: '+1 (800) 555-0199',
};

export const navLinks = [
  { label: 'Models', href: '#models' },
  { label: 'Battery', href: '#battery' },
  { label: 'Smart Tech', href: '#smart-tech' },
  { label: 'App', href: '#app-slider' },
  { label: 'Global', href: '#global-map' },
];

export const models = [
  {
    name: 'Street',
    logo: '/images/models/street-logo.svg',
    desktopImage: '/images/models/street.jpg',
    mobileImage: '/images/models/street.jpg',
    ctaLabel: 'Configure',
  },
  {
    name: 'Sport',
    logo: '/images/models/sport-logo.svg',
    desktopImage: '/images/models/sport.jpg',
    mobileImage: '/images/models/sport.jpg',
    ctaLabel: 'Configure',
  },
  {
    name: 'Scooter',
    logo: '/images/models/scooter-logo.svg',
    desktopImage: '/images/models/scooter.jpg',
    mobileImage: '/images/models/scooter.jpg',
    ctaLabel: 'Register Interest',
  },
  {
    name: 'Funduro',
    logo: '/images/models/funduro-logo.svg',
    desktopImage: '/images/models/funduro.jpg',
    mobileImage: '/images/models/funduro.jpg',
    ctaLabel: 'Register Interest',
  },
];

export const batteryStats = [
  {
    label: 'Industry-leading range',
    value: 343,
    suffix: ' KMS',
  },
  {
    label: 'Highest warranty',
    value: 100000,
    suffix: ' KM',
    prefix: 'Up to ',
  },
  {
    label: 'Levels of safety',
    value: 6,
    suffix: '',
  },
];

export const appSlides = [
  {
    title: 'Diagnostics',
    description:
      'Real-time telemetry, battery health checks, and proactive system alerts directly from your smartphone.',
    image: '/images/app/diagnostics.svg',
  },
  {
    title: 'Ride Analytics',
    description:
      'Track lean angles, regeneration efficiency, top speed, and trip history after every ride.',
    image: '/images/app/analytics.svg',
  },
  {
    title: 'Remote Lock & Geo-Fence',
    description:
      'Immobilize your EV-MOD remotely and receive instant tamper or movement notifications.',
    image: '/images/app/security.svg',
  },
  {
    title: 'OTA Updates',
    description:
      'Receive performance calibrations, new ride modes, and smart features over the air.',
    image: '/images/app/ota.svg',
  },
];

export const regions = [
  {
    name: 'Europe',
    overlayId: 'europe',
    countries: [
      { name: 'Germany', image: '/images/map/germany.svg' },
      { name: 'Austria', image: '/images/map/austria.svg' },
      { name: 'Switzerland', image: '/images/map/switzerland.svg' },
    ],
  },
  {
    name: 'India',
    overlayId: 'india',
    countries: [
      { name: 'Bengaluru', image: '/images/map/india-blr.svg' },
      { name: 'Mumbai', image: '/images/map/india-bom.svg' },
      { name: 'New Delhi', image: '/images/map/india-del.svg' },
    ],
  },
  {
    name: 'UK & Ireland',
    overlayId: 'uk',
    countries: [
      { name: 'United Kingdom', image: '/images/map/uk.svg' },
      { name: 'Ireland', image: '/images/map/ireland.svg' },
    ],
  },
  {
    name: 'Nepal',
    overlayId: 'nepal',
    countries: [
      { name: 'Kathmandu', image: '/images/map/nepal.svg' },
    ],
  },
  {
    name: 'Turkiye',
    overlayId: 'turkiye',
    countries: [
      { name: 'Istanbul', image: '/images/map/turkiye.svg' },
    ],
  },
  {
    name: 'View All',
    overlayId: 'all',
    countries: [
      { name: 'Germany', image: '/images/map/germany.svg' },
      { name: 'India', image: '/images/map/india-blr.svg' },
      { name: 'United Kingdom', image: '/images/map/uk.svg' },
      { name: 'Nepal', image: '/images/map/nepal.svg' },
      { name: 'Turkiye', image: '/images/map/turkiye.svg' },
    ],
  },
];

export const footerGroups = [
  {
    title: 'Discover',
    links: [
      { label: 'Street', href: '#models' },
      { label: 'Sport', href: '#models' },
      { label: 'Scooter', href: '#models' },
      { label: 'Funduro', href: '#models' },
    ],
  },
  {
    title: 'Purchase',
    links: [
      { label: 'Configure', href: '#models' },
      { label: 'Book Test Ride', href: '#hero' },
      { label: 'Financing', href: '#join-future' },
      { label: 'Locate Dealer', href: '#global-map' },
    ],
  },
  {
    title: 'Discover Us',
    links: [
      { label: 'Battery Tech', href: '#battery' },
      { label: 'Smart Tech', href: '#smart-tech' },
      { label: 'Connected App', href: '#app-slider' },
      { label: 'Global Presence', href: '#global-map' },
    ],
  },
  {
    title: 'Reach Out',
    links: [
      { label: 'Contact Support', href: 'mailto:hello@ev-mod.example' },
      { label: 'Press & Media', href: '#join-future' },
      { label: 'Careers', href: '#join-future' },
      { label: 'Partner With Us', href: '#global-map' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#legal' },
      { label: 'Terms of Use', href: '#legal' },
      { label: 'Warranty Policy', href: '#battery' },
      { label: 'Cookie Settings', href: '#legal' },
    ],
  },
];
