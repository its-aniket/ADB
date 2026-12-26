export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.setudesignconcepts.com'
).replace(/\/+$/, '');

export const siteName = 'SETU Design Concepts';

export const address = {
  streetAddress: "S. No. 91/1, A Sahakarvrind Gruhasanstha Maryadit, 2, Malhar, Plot No. 76 A, Lane Number 14, Sahakar Vrinda Society, Ramkrishna Paramhans Nagar, Kothrud",
  addressLocality: 'Pune',
  addressRegion: 'Maharashtra',
  postalCode: '411038',
  addressCountry: 'IN',
} as const;

export const oneLineAddress: string = `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}, India`;
export const openingHours = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '10:00',
  closes: '18:00',
  label: 'Monday to Sunday, 10 am to 6 pm',
} as const;
const mapPin = '18.5126009,73.8047381';
export const mapEmbedUrl: string = `https://www.google.com/maps?q=${mapPin}&z=17&hl=en&output=embed`;
export const mapLinkUrl: string = `https://www.google.com/maps/search/?api=1&query=${mapPin}`;
export const mainPhone: string = '+91 93079 28110';
export const secondaryPhone: string = '+91 98231 31050';
export const socialLinks: string[] = [];
export const homeTitle = 'SETU Design Concepts | Architecture, Interiors & PMC in Pune';
export const homeDescription = 'SETU Design Concepts is an architecture, interior design and project management consultancy studio in Kothrud, Pune, serving clients across India.';
