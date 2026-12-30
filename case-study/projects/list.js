/* All projects, in the order they appear on the home page.
   ready: true = the page is finished, so its card opens it; without it the card says "coming soon".
   To add a project: add a line here + create projects/<slug>.js (copy _template.js). */
window.PROJECTS = [
  { slug: 'smartmove', ready: true,    name: 'Smartmove',    tags: 'App Design · Branding',   brand: ['#4AC6EE', '#5C70D6'], cover: 'img/work/cover_smartmove.webp', hover: 'linear-gradient(135deg,#4AC6EE,#5C70D6)', logo: 'img/work/smartmove_logo.svg' },
  { slug: 'arkia', ready: true,        name: 'Arkia',        tags: 'Web Design · Redesign',   brand: ['#802173', '#EC4E9C'], cover: 'img/work/cover_arkia.webp', hover: '#802173', logo: 'img/work/arkia_logo.webp' },
  { slug: 'hatzrif', ready: true,      name: 'Hatzrif',      tags: 'Branding · Social Media', brand: ['#F7AA41', '#E58E1F'], cover: 'img/work/cover_hatzrif.webp', hover: '#F7AA41', logo: 'img/work/hatzrif_logo_real_cream.svg', logoClass: 'tall' },
  { slug: 'pulp-fiction', name: 'Pulp Fiction', tags: 'Web Design · AI Build',   brand: ['#1A1A1A', '#3A0A0A'], cover: 'img/work/cover_pulp_fiction.webp', hover: '#111111', logo: 'img/work/pulp_fiction_logo_real.webp', logoClass: 'wide' }
];
