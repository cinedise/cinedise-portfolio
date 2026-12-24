/**
 * Centralized site configuration
 * Single source of truth for contact details, social links, and company information
 */

export const siteConfig = {
  company: {
    name: 'Cinedise Studio',
    url: 'https://cinedise.com',
    tagline: 'Crafting Visual Stories',
  },
  /**
   * Used in the LocalBusiness structured data. Keep it identical to the Google
   * Business Profile address.
   */
  address: {
    streetAddress: 'Indiabulls Greens, Kon',
    postalCode: '410221',
    addressLocality: 'Panvel',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  contact: {
    email: 'hello@cinedise.com',
    phones: [
      {
        number: '+918108859741',
        display: '+91 81088 59741',
      },
      {
        number: '+919382788853',
        display: '+91 93827 88853',
      },
    ],
  },
  social: {
    instagram: {
      url: 'https://www.instagram.com/cinedisestudio',
      label: 'Instagram',
      icon: 'fa-instagram',
    },
    youtube: {
      url: 'https://youtube.com/@cinedise?si=gV6O790ZKDjIDTj5',
      label: 'YouTube',
      icon: 'fa-youtube',
    },
  },
} as const;

const { streetAddress, addressLocality, addressRegion, postalCode } = siteConfig.address;

/** The studio address as one line, e.g. for the footer and contact page. */
export const formattedAddress = `${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}`;

/** Google Maps search link for the studio address. */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${siteConfig.company.name}, ${formattedAddress}`
)}`;
