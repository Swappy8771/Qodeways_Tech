/**
 * Single source of truth for company details, navigation and links.
 * Update values here — Navbar, Footer, Contact and WhatsApp all read from it.
 */

export const site = {
  name: 'Qodeways Technology',
  shortName: 'Qodeways',
  tagline: 'We engineer high-performance web, mobile, and cloud products for ambitious teams worldwide.',

  emails: ['info@qodeways.com', 'sales@qodeways.com'],
  phone: { display: '+91 739 7959 142', tel: '+917397959142' },
  address: ['Pimpri-Chinchwad, Pune', 'Maharashtra, India'],
  mapQuery: 'Pimpri-Chinchwad, Pune, Maharashtra, India',
  hours: ['Mon – Fri: 9:00 – 19:00', 'Saturday: 9:00 – 16:00'],

  whatsapp: {
    number: '917397959142', // international format, digits only
    message: "Hi Qodeways, I'd like to discuss a project.",
  },
};

export const whatsappUrl = (message = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

/**
 * Social profiles. Leave `url` empty to hide an icon —
 * fill in the real profile URLs to show them in the Footer and Contact page.
 */
export const socialLinks = [
  {
    label: 'LinkedIn',
    url: '',
    path: 'M6.5 8.5h-3v10h3v-10zM5 5.5a1.7 1.7 0 100 3.4A1.7 1.7 0 005 5.5zM20.5 13c0-2.7-1.4-4.1-3.5-4.1-1.6 0-2.3.9-2.7 1.6v-1.4h-3v10h3v-5.6c0-1.5.3-3 2.1-3 1.8 0 1.8 1.7 1.8 3.1v5.5h3.3V13z',
  },
  {
    label: 'GitHub',
    url: '',
    path: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z',
  },
  {
    label: 'X (Twitter)',
    url: '',
    path: 'M5 4h3.6l4 5.4L17.3 4H20l-6 7.3L20.6 20H17l-4.5-6-4.7 6H5.3l6.4-8.1L5 4z',
  },
  {
    label: 'Instagram',
    url: '',
    path: 'M12 7.3a4.7 4.7 0 100 9.4 4.7 4.7 0 000-9.4zm0 7.7a3 3 0 110-6 3 3 0 010 6zm6-7.9a1.1 1.1 0 11-2.2 0 1.1 1.1 0 012.2 0zM21 8.1c-.1-1.5-.4-2.8-1.5-3.9S17.1 2.8 15.6 2.7C14.1 2.6 9.9 2.6 8.4 2.7 6.9 2.8 5.6 3.1 4.5 4.2S3.1 6.6 3 8.1c-.1 1.5-.1 5.7 0 7.2.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.5.1 5.7.1 7.2 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.5.1-5.7 0-7.2z',
  },
].filter((s) => s.url);
