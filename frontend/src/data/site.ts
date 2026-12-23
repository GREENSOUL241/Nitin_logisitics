export interface PhoneContact {
  label: string;
  display: string;
  tel: string;
  whatsapp: string;
}

export const SITE = {
  name: 'Nitin Logistics',
  shortName: 'NL',
  tagline: 'Moving Businesses Forward. Reliable Transportation & Logistics Solutions Across India.',
  city: 'Bhiwandi, Maharashtra',
  established: 2012,
  founder: 'Mr. Baijnath Tirth Sahani',
  coordinates: '19.2813° N · 73.0483° E',
  fleetCount: 21,
  fleetReg: 'MH-04',
  statesCovered: 21,
  email: 'nitinlogistics1977@gmail.com',
  phones: [
    {
      label: 'Primary Dispatch',
      display: '+91 95036 21055',
      tel: '+919503621055',
      whatsapp: 'https://wa.me/919503621055?text=Hello%20Nitin%20Logistics%2C%20I%20would%20like%20to%20request%20a%20freight%20quote.',
    },
    {
      label: 'Operations Desk',
      display: '+91 88303 96911',
      tel: '+918830396911',
      whatsapp: 'https://wa.me/918830396911?text=Hello%20Nitin%20Logistics%2C%20I%20would%20like%20to%20request%20a%20freight%20quote.',
    },
    {
      label: 'Booking Line',
      display: '+91 87667 20671',
      tel: '+918766720671',
      whatsapp: 'https://wa.me/918766720671?text=Hello%20Nitin%20Logistics%2C%20I%20would%20like%20to%20request%20a%20freight%20quote.',
    },
  ] satisfies PhoneContact[],
  navLinks: [
    { label: 'Overview', href: '#company-intro' },
    { label: 'Services', href: '#company-intro', phaseTag: 'Phase 2' },
    { label: 'Fleet', href: '#company-intro', phaseTag: 'Phase 2' },
    { label: 'Coverage', href: '#company-intro', phaseTag: 'Phase 2' },
  ],
  metrics: [
    {
      value: '21',
      suffix: '',
      label: 'Self-Owned Vehicles',
      meta: 'MH-04 fleet · permit verification pending',
    },
    {
      value: '21',
      suffix: '',
      label: 'States & UTs Covered',
      meta: 'Standard Pan-India road lanes',
    },
    {
      value: '2012',
      suffix: '',
      label: 'Established in Bhiwandi',
      meta: 'Founded by Mr. Baijnath Tirth Sahani',
    },
    {
      value: '24/7',
      suffix: '',
      label: 'Dispatch Accessibility',
      meta: '3 direct phone & WhatsApp lines',
    },
  ],
  media: {
    heroPoster: '/media/hero-poster.jpg',
    heroVideo: '/media/hero-truck-placeholder.mp4',
    heroVideoCredit: 'Temporary placeholder: Mixkit #1919 ("Trailers on a foggy road") — Free Stock Video License',
    heroVideoSourceUrl: 'https://mixkit.co/free-stock-video/trailers-on-a-foggy-road-1919/',
    introHub: '/media/intro-fleet-hub.jpg',
  },
} as const;
