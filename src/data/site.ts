// One source of truth for business facts. Change a fact here and it updates
// every page, the schema, and llms.txt. Never add a claim that isn't confirmed.
export const SITE = {
  name: 'Window Washing Pro',
  short: 'WWP',
  url: 'https://windowwashing.pro',
  phone: '413-224-8455',
  phoneHref: 'tel:+14132248455',
  email: 'tlandry@windowwashing.pro',
  tagline: 'Professional window cleaning for the Berkshires and Worcester County, Massachusetts.',
  // Unconfirmed trust items stay null until the owners confirm them.
  insured: null as null | string, // e.g. 'Fully insured — general liability and workers’ comp'
  guarantee: null as null | string, // e.g. 'Streak-free guarantee — we come back free if a window isn’t right'
  hours: null as null | string,
};

export const AREAS = {
  berkshires: {
    name: 'The Berkshires',
    county: 'Berkshire County',
    focus: 'Residential first, select commercial',
    towns: ['Lenox', 'Stockbridge', 'Great Barrington', 'Williamstown'],
  },
  worcester: {
    name: 'Worcester County',
    county: 'Worcester County',
    focus: 'Commercial first, select residential',
    towns: ['Worcester', 'Shrewsbury', 'Westborough', 'Northborough', 'Grafton'],
  },
};

export const ALL_TOWNS = [...AREAS.berkshires.towns, ...AREAS.worcester.towns];

export const PACKAGES = [
  {
    id: 'silver',
    name: 'Silver',
    tagline: 'The essential clean',
    includes: ['Interior and exterior glass', 'Basic sill wipe-down'],
    bestFor: 'Homes that need a regular refresh',
  },
  {
    id: 'gold',
    name: 'Gold',
    tagline: 'The full refresh',
    popular: true,
    includes: [
      'Everything in Silver',
      'Screens removed and washed',
      'Deep-cleaned tracks and sills',
      'Frame and sash wipe-down',
      'Cobweb removal',
    ],
    bestFor: 'A thorough spring or fall clean, move-ins, listing a home',
  },
  {
    id: 'sapphire',
    name: 'Sapphire',
    tagline: 'The ultimate protection',
    includes: [
      'Everything in Gold',
      'Hydrophobic glass sealant that helps water bead and run off, so glass stays cleaner longer',
    ],
    bestFor: 'The longest-lasting clean between visits',
  },
];

export const NAV = [
  { href: '/residential-window-cleaning/', label: 'Residential' },
  { href: '/commercial-window-cleaning/', label: 'Commercial' },
  { href: '/packages/', label: 'Packages' },
  { href: '/service-areas/', label: 'Service Areas' },
  { href: '/about/', label: 'About' },
  { href: '/faq/', label: 'FAQ' },
];

// Sitewide LocalBusiness schema (one source). Fields with no confirmed value are left out.
export const localBusiness = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  url: `${SITE.url}/`,
  telephone: '+1-413-224-8455',
  email: SITE.email,
  description: SITE.tagline,
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Berkshire County, MA' },
    { '@type': 'AdministrativeArea', name: 'Worcester County, MA' },
    ...ALL_TOWNS.map((t) => ({ '@type': 'City', name: `${t}, MA` })),
  ],
  knowsAbout: ['Window cleaning', 'Commercial window cleaning', 'Screen and track cleaning', 'Hydrophobic glass sealant'],
};
