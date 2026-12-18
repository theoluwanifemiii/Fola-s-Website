// Per-route title, description and social preview. The prerender script writes these into each
// page's HTML; RouteMeta keeps the tags in step during client-side navigation.

export const ORIGIN = 'https://www.folabomiamoo.xyz';

export const PAGES = {
  '/': {
    title: 'Fọlábòmí Àmọ̀ó | Product Marketing & Operations',
    description: 'Fọlábòmí Àmọ̀ó is a Lagos-based product marketer and Vascan co-founder. Explore his work in product strategy, go-to-market and operations.',
    image: '/og/home.jpg',
    imageAlt: 'Fọlábòmí Àmọ̀ó in a fila cap and printed agbada, with a red name tag reading “Hello! my name is Fọlábòmí”.',
  },
  '/about': {
    title: 'About Abdulwahab Olúfọlábòmí Sanuth',
    description: 'Meet Abdulwahab Olúfọlábòmí Sanuth, a Lagos-based product, marketing and operations professional. Explore his career from investment research to tech.',
    image: '/og/about.jpg',
    imageAlt: 'Abdulwahab Olúfọlábòmí Sanuth in profile, presenting to a room.',
  },
  '/writing': {
    title: 'Copywriting & Content Portfolio | Fọlábòmí Àmọ̀ó',
    description: 'Explore Fọlábòmí Àmọ̀ó’s copywriting samples, including ETAP insurance campaigns, fintech explainers, Vascan launch emails and B2B content.',
    image: '/og/writing.jpg',
    imageAlt: 'An ETAP car insurance ad beside the Vascan for Cre8ives launch email, under the title Copywriting & Content Portfolio.',
  },
  '/corner': {
    title: 'Fọlá’s Corner | Poetry, Fiction & Nonfiction',
    description: 'Browse 14 poetry collections by Fọlábòmí Àmọ̀ó and find his fiction, nonfiction and standalone poems, with links to read and buy his work.',
    image: '/og/corner.jpg',
    imageAlt: 'Covers of six poetry collections by Fọlábòmí Àmọ̀ó, under the title Fọlá’s Corner.',
  },
  '/work/medicare': {
    title: 'Medicare Supply Chain | Pharma Marketplace Case Study',
    description: 'See how research in Abuja and Lagos informed a shared library of 5,000+ pharmaceutical products with standard details and photos of actual packaging.',
    image: '/og/medicare.jpg',
    imageAlt: 'Fọlábòmí presenting a slide titled “Reason 7: Poor Timing”, with the label Medicare Supply Chain case study.',
  },
  '/work/vascan': {
    title: 'Vascan | Art-Tech Product Strategy Case Study',
    description: 'See how Vascan co-founder Fọlábòmí Àmọ̀ó helped build and grow four art-tech products for creatives, galleries, dealers and collectors.',
    image: '/og/vascan.jpg',
    imageAlt: 'Fọlábòmí in a Vascan t-shirt between two paintings at a gallery, with the label Vascan case study.',
  },
  '/work/halvest': {
    title: 'Halvest | Web & Mobile App Design Case Study',
    description: 'How Fọlábòmí Àmọ̀ó led Halvest’s web app redesign and the design of its first Android and iOS apps, from designer selection to copy review and handover.',
    image: '/og/halvest.jpg',
    imageAlt: 'The redesigned Halvest web screen beside the title of the web and mobile app case study.',
  },
  '/work/a-blank-canvas': {
    title: 'A Blank Canvas | Art Media Content Strategy Case Study',
    description: 'See how A Blank Canvas used articles, interviews, podcasts and webinars to build an art media audience and reach 25,000+ reads in 2026.',
    image: '/og/a-blank-canvas.jpg',
    imageAlt: 'A Blank Canvas case study card with the line “art is more than the work on the wall” and 25,000+ reads in 2026.',
  },
  '/work/pramie-pub': {
    title: 'The Pramie Pub | Editorial Operations Case Study',
    description: 'How The Pramie Pub built an editorial workflow, managed contributors and reached 1,000+ monthly views for its technology publication.',
    image: '/og/pramie-pub.jpg',
    imageAlt: 'The Pramie Pub case study card showing editorial process, contributors and audience, with 1,000+ monthly views.',
  },
};

const canonicalPath = (path) => (path === '/' ? '/' : path.replace(/\/+$/, ''));

/** Head tags for a route. Unknown paths get the homepage's, as the SPA fallback serves the homepage. */
export function headFor(pathname) {
  const path = canonicalPath(pathname);
  const page = PAGES[path] ?? PAGES['/'];
  const url = ORIGIN + (PAGES[path] ? path : '/');
  const image = ORIGIN + page.image;
  return {
    title: page.title,
    canonical: url,
    meta: [
      ['name', 'description', page.description],
      ['property', 'og:type', 'website'],
      ['property', 'og:url', url],
      ['property', 'og:title', page.title],
      ['property', 'og:description', page.description],
      ['property', 'og:image', image],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['property', 'og:image:alt', page.imageAlt],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', page.title],
      ['name', 'twitter:description', page.description],
      ['name', 'twitter:image', image],
      ['name', 'twitter:image:alt', page.imageAlt],
    ],
  };
}
