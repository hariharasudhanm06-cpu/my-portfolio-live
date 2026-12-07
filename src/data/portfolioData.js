/**
 * PORTFOLIO CONFIGURATION
 * -----------------------
 * Edit this file to customize your name, project preview images,
 * live website URLs, social profile links, and contact endpoint.
 */

export const PORTFOLIO_CONFIG = {
  // Replace "YOUR NAME" with your actual name or studio brand
  developerName: 'YOUR NAME',
  roleTitle: 'Freelance Website Developer',
  availabilityLabel: 'Available for Freelance Projects',

  // Optional: Add a Formspree / Web3Forms / backend endpoint URL to enable live submissions.
  // Leave empty ("") to run the contact form in clearly labelled Demo Mode.
  contactFormEndpoint: '',
};

export const HERO_CONTENT = {
  heading: 'CRAFTING DIGITAL EXPERIENCES',
  subtitle:
    "Hi, I'm a Freelance Website Developer. I build modern, creative and responsive websites for businesses.",
  primaryCta: 'Explore My Work',
  secondaryCta: 'Contact Me',
};

export const ABOUT_CONTENT = {
  heading: 'ABOUT ME',
  description:
    "I'm a passionate website developer focused on creating modern, attractive and user-friendly websites for businesses.",
  pillars: [
    {
      id: 'web-design',
      title: 'Web Design',
      description: 'Bespoke visual direction with futuristic layouts, clean hierarchy, and high-contrast aesthetics.',
      accent: 'purple',
    },
    {
      id: 'frontend-dev',
      title: 'Frontend Development',
      description: 'Interactive, component-driven interfaces powered by modern JavaScript, React, and smooth motion.',
      accent: 'blue',
    },
    {
      id: 'responsive-web',
      title: 'Responsive Websites',
      description: 'Pixel-tuned experiences that adapt seamlessly across desktops, laptops, tablets, and mobile phones.',
      accent: 'cyan',
    },
    {
      id: 'creative-ui-ux',
      title: 'Creative UI/UX',
      description: 'Intuitive user journeys enhanced with purposeful micro-interactions, spatial depth, and clarity.',
      accent: 'purple',
    },
  ],
};

// Keep strictly factual skill entries without invented proficiency percentages or years of experience
export const SKILLS_LIST = [
  {
    id: 'html',
    name: 'HTML',
    tag: 'Semantic Structure',
    color: '#3b82f6',
    shape: 'octahedron',
    summary: 'Clean, accessible, SEO-ready document markup and structured layouts.',
  },
  {
    id: 'css',
    name: 'CSS',
    tag: 'Visual Styling & 3D',
    color: '#06b6d4',
    shape: 'torus',
    summary: 'Modern Grid, Flexbox, glassmorphism, custom properties, and fluid animations.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    tag: 'Interactive Logic',
    color: '#8b5cf6',
    shape: 'icosahedron',
    summary: 'Dynamic DOM interactions, asynchronous flows, and smooth user experiences.',
  },
  {
    id: 'react',
    name: 'React',
    tag: 'Component Architecture',
    color: '#38bdf8',
    shape: 'torusKnot',
    summary: 'Modular single-page applications, reusable UI systems, and 3D canvas integration.',
  },
  {
    id: 'responsive-design',
    name: 'Responsive Web Design',
    tag: 'Multi-Device Craft',
    color: '#a855f7',
    shape: 'box',
    summary: 'Mobile-first breakpoints, fluid typography, and consistent cross-viewport polish.',
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX Design',
    tag: 'Human-Centered Flow',
    color: '#22d3ee',
    shape: 'dodecahedron',
    summary: 'Clarity-driven interfaces, visual storytelling, and friction-free navigation.',
  },
];

/**
 * FEATURED PROJECTS
 * -----------------
 * To update a project:
 * 1. Replace `image` with your actual screenshot path (e.g., '/projects/my-screenshot.png').
 * 2. Add your real website link in `liveUrl` (e.g., 'https://example.com').
 *    While `liveUrl` is empty (""), the card is shown as a Demo Preview.
 */
export const PROJECTS_LIST = [
  {
    id: 'black-white-showroom',
    title: 'Black & White Family Showroom',
    category: 'Clothing Website',
    description:
      'Modern retail storefront showcase highlighting curated family fashion collections, seasonal lookbooks, and effortless store discovery.',
    image: '/projects/black-white-showroom.svg',
    liveUrl: '',
    accentGradient: 'from-purple-500 via-blue-500 to-cyan-400',
    highlights: ['Lookbook Showcase', 'Category Filtering UI', 'Mobile-Ready Layout'],
  },
  {
    id: 'villapuram-bismi-hotel',
    title: 'Villapuram Bismi Hotel',
    category: 'Restaurant Website',
    description:
      'Appetizing hospitality web experience featuring signature dishes, digital menu presentation, dining ambiance highlights, and quick inquiry access.',
    image: '/projects/villapuram-bismi-hotel.svg',
    liveUrl: '',
    accentGradient: 'from-cyan-400 via-blue-500 to-purple-500',
    highlights: ['Interactive Menu Preview', 'Reservation CTA', 'Responsive Dining Guide'],
  },
  {
    id: 'club19-the-gym',
    title: 'Club19 The GYM',
    category: 'Gym Website',
    description:
      'High-energy fitness brand platform presenting training zones, membership tiers, class schedules, and bold kinetic visual styling.',
    image: '/projects/club19-the-gym.svg',
    liveUrl: '',
    accentGradient: 'from-blue-500 via-purple-500 to-cyan-400',
    highlights: ['Program Showcase', 'Membership Cards', 'High-Contrast Motion'],
  },
  {
    id: 'nanayam-supermarket',
    title: 'Nanayam Supermarket',
    category: 'Supermarket Website',
    description:
      'Clean digital storefront designed for everyday grocery browsing, featured aisle promotions, and convenient neighborhood shopping details.',
    image: '/projects/nanayam-supermarket.svg',
    liveUrl: '',
    accentGradient: 'from-cyan-400 via-purple-500 to-blue-500',
    highlights: ['Department Grid', 'Weekly Offers Banner', 'Fast Product Discovery'],
  },
  {
    id: 'dr-reginald-ross-clinic',
    title: 'Dr Reginald Ross Clinic',
    category: 'Healthcare Website',
    description:
      'Trust-centered medical clinic portal offering clear department information, doctor profile presentation, and accessible patient appointment guidance.',
    image: '/projects/dr-reginald-ross-clinic.svg',
    liveUrl: '',
    accentGradient: 'from-blue-400 via-cyan-400 to-purple-500',
    highlights: ['Patient-First UI', 'Care Services Overview', 'Accessible Typography'],
  },
];

export const SERVICES_LIST = [
  {
    id: 'business-websites',
    title: 'Business Website Development',
    description:
      'Tailored company websites engineered for credibility, fast loading, and memorable first impressions.',
    iconKey: 'building',
    glow: 'purple',
  },
  {
    id: 'restaurant-websites',
    title: 'Restaurant Website Design',
    description:
      'Rich visual menus, table inquiry sections, and atmospheric brand storytelling for food & hospitality businesses.',
    iconKey: 'utensils',
    glow: 'cyan',
  },
  {
    id: 'ecommerce-websites',
    title: 'E-commerce Website Design',
    description:
      'Conversion-focused product showcases, intuitive catalog navigation, and seamless storefront interfaces.',
    iconKey: 'shopping',
    glow: 'blue',
  },
  {
    id: 'clinic-websites',
    title: 'Hospital & Clinic Websites',
    description:
      'Calm, authoritative healthcare websites built for patient clarity, service discovery, and effortless contact.',
    iconKey: 'heartPulse',
    glow: 'cyan',
  },
  {
    id: 'gym-websites',
    title: 'Gym & Fitness Websites',
    description:
      'Dynamic, motivational layouts showcasing training programs, facilities, and membership sign-up flows.',
    iconKey: 'dumbbell',
    glow: 'purple',
  },
  {
    id: 'responsive-design',
    title: 'Responsive Website Design',
    description:
      'Fluid multi-screen engineering ensuring crisp visuals and smooth touch interactions on every device.',
    iconKey: 'smartphone',
    glow: 'blue',
  },
];

/**
 * EDITABLE SOCIAL LINKS
 * ---------------------
 * Add your real profile URLs or email address below.
 * Empty URLs are safely shown as "Not configured yet" without fake links.
 */
export const SOCIAL_LINKS = [
  { id: 'email', label: 'Email', url: '', placeholder: 'mailto:you@example.com' },
  { id: 'linkedin', label: 'LinkedIn', url: '', placeholder: 'https://linkedin.com/in/your-profile' },
  { id: 'github', label: 'GitHub', url: '', placeholder: 'https://github.com/your-username' },
  { id: 'fiverr', label: 'Fiverr', url: '', placeholder: 'https://fiverr.com/your-username' },
  { id: 'upwork', label: 'Upwork', url: '', placeholder: 'https://upwork.com/freelancers/your-id' },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: '3D Lab', href: '#creative-lab' },
  { label: 'Contact', href: '#contact' },
];
