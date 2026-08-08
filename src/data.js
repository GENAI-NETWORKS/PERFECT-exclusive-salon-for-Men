// ============================================================
// data.js — All static content for PERFECT Exclusive Salon
// Edit this file to update services, reviews, nav links, etc.
// ============================================================

export const NAV_LINKS = [
  { label: 'Home',      href: '#home' },
  { label: 'Services',  href: '#services' },
  { label: 'Gallery',   href: '#gallery' },
  { label: 'Reviews',   href: '#reviews' },
  { label: 'Contact',   href: '#contact' },
];

export const BUSINESS = {
  name:    'PERFECT exclusive salon for men',
  tagline: "Exclusive Salon for Men",
  subheading: 'Premium, Exclusive Grooming in Salem',
  address: '77, Rajaji Road, West, Seerangapalayam, Salem (M.Corp.), Tamil Nadu 636007',
  phone:   '96777 69877',
  phoneRaw: '9677769877',
  hours:   'Open Daily · Closes 10:00 PM',
  rating:   4.6,
  reviewCount: 80,
  mapsUrl: 'https://www.google.com/maps/place/PERFECT+Exclusive+salon+for+Mens/@11.668258,78.1507522,17z/data=!3m1!4b1!4m6!3m5!1s0x3babf1237002af4f:0x3b5ae26eb8ce19!8m2!3d11.6682528!4d78.1533271!16s%2Fg%2F11x70h2pq8?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D',
  mapsEmbedSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.399!2d78.1507522!3d11.668258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf1237002af4f%3A0x3b5ae26eb8ce19!2sPERFECT%20Exclusive%20salon%20for%20Mens!5e0!3m2!1sen!2sin!4v1723101000000!5m2!1sen!2sin',
};

export const SERVICES = [
  {
    id: 'haircut',
    icon: 'Scissors',
    name: 'Haircut',
    description: 'Classic cuts, modern fades & tapers — styled to your preference.',
  },
  {
    id: 'beard',
    icon: 'Wand2',
    name: 'Beard Trim & Styling',
    description: 'Shape, define and clean up your beard for a sharp, polished look.',
  },
  {
    id: 'shave',
    icon: 'Zap',
    name: 'Clean Shave',
    description: 'Smooth, close shave with hot towel prep for ultimate skin comfort.',
  },
  {
    id: 'hairspa',
    icon: 'Droplets',
    name: 'Hair Spa',
    description: 'Deep conditioning treatment to restore shine and reduce hair fall.',
  },
  {
    id: 'massage',
    icon: 'Hand',
    name: 'Head Massage',
    description: 'Relaxing scalp massage to relieve stress and improve circulation.',
  },
  {
    id: 'facial',
    icon: 'Sparkles',
    name: 'Facial',
    description: 'Cleanse, exfoliate & hydrate for refreshed, healthy-looking skin.',
  },
  {
    id: 'pedicure',
    icon: 'Footprints',
    name: 'Pedicure',
    description: 'Foot soak, scrub and nail care for clean, well-groomed feet.',
  },
  {
    id: 'manicure',
    icon: 'HandMetal',
    name: 'Manicure',
    description: 'Hand care, nail shaping and buffing for neat, presentable hands.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Kram R.',
    stars: 5,
    text: 'Sekar gave me an excellent haircut — precise, professional and at a great price. Will definitely be back!',
  },
  {
    id: 2,
    name: 'Manoj S.',
    stars: 5,
    text: 'Friendly staff and outstanding value for money. The salon is clean and the service is always consistent.',
  },
  {
    id: 3,
    name: 'Vignesh V.',
    stars: 5,
    text: 'Ajith and Afzal are incredibly attentive and skilled. Best beard styling I\'ve had in Salem!',
  },
  {
    id: 4,
    name: 'Kanagaraj R.',
    stars: 4,
    text: 'Hygienic space, polite staff and a very satisfying haircut every single visit. Highly recommend.',
  },
  {
    id: 5,
    name: 'Suresh P.',
    stars: 5,
    text: 'The head massage here is absolutely top-notch. Madesh and Suheil really know what they\'re doing.',
  },
];

export const STATS = [
  { icon: 'Star',      value: '4.6★',  label: 'Google Rating' },
  { icon: 'Users',     value: '80+',   label: 'Happy Reviews' },
  { icon: 'Clock',     value: '10 PM', label: 'Open Till' },
  { icon: 'DoorOpen',  value: '7 Days', label: 'Walk-ins Welcome' },
];

// Placeholder gallery items — swap `bg` with a real image `src` when available
export const GALLERY_ITEMS = [
  { id: 1, label: 'Salon Interior',       bg: '#1a1a2e' },
  { id: 2, label: 'Storefront Signage',   bg: '#16213e' },
  { id: 3, label: 'Haircut in Progress',  bg: '#0f3460' },
  { id: 4, label: 'Styling Chairs',       bg: '#533483' },
  { id: 5, label: 'Beard Styling',        bg: '#1a1a2e' },
  { id: 6, label: 'Hair Spa Treatment',   bg: '#0f3460' },
];
