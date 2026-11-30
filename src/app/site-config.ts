// site-config.ts
// Single source of truth for Baillies Marquees business details.
// Header, footer, contact panel and Contact Us page all read from here,
// so an address / phone change only ever needs making in this one file.

export const SITE = {
  name: 'Baillies Marquees',
  legalName: 'Baillies Marquees Ltd',
  tagline: ['Weddings', 'Events', 'Corporate', 'Festivals'],

  // Logo files live in /public/assets/images (served at /assets/images)
  logo: 'assets/images/baillies-logo.png',                    // full logo with tagline
  logoOnDark: 'assets/images/baillies-logo-white.png',        // full logo, for navy backgrounds
  logoCompact: 'assets/images/baillies-logo-compact.png',     // canopy + wordmark, for the header
  logoCompactOnDark: 'assets/images/baillies-logo-compact-white.png',

  address: {
    line1: 'Legbrannoch Road',
    town: 'Motherwell',
    postcode: 'ML1 5SZ',
    country: 'Scotland',
  },

  // what3words for the yard entrance.
  // Enter the three words WITHOUT the leading slashes, e.g. 'index.home.raft'.
  // Leave blank and the what3words blocks hide themselves automatically.
  what3words: '',

  email: 'info@bailliesmarquees.co.uk',

  phones: {
    glasgow:   { label: 'Glasgow',   display: '0141 774 0830', tel: '+441417740830' },
    edinburgh: { label: 'Edinburgh', display: '0131 510 0162', tel: '+441315100162' },
    emergency: { label: '24/7 Emergency', display: '07724 705815', tel: '+447724705815' },
  },

  hours: [
    { days: 'Monday – Friday', time: '9am – 5pm' },
    { days: 'Saturday – Sunday', time: 'Closed' },
  ],

  company: {
    vat: '796433879',
    regNo: 'SC469838',
  },

  social: {
    facebook: '',   // add full URLs when available — icons hide while blank
    instagram: '',
  },
} as const;

/** "Legbrannoch Road, Motherwell, ML1 5SZ" */
export const SITE_ADDRESS_ONE_LINE =
  `${SITE.address.line1}, ${SITE.address.town}, ${SITE.address.postcode}`;

/** Google Maps directions link for the yard */
export const SITE_MAPS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent(SITE_ADDRESS_ONE_LINE);   // address only — avoids Google's old business listing

/** what3words map link (empty string when no words are set) */
export const SITE_W3W_URL = SITE.what3words
  ? `https://what3words.com/${SITE.what3words}`
  : '';
