// Copywriting portfolio, taken from "Abdulwahab Olúfọlábòmí Sanuth - Copywriting Portfolio.pdf".
// All links are the ones embedded in that PDF. Each sample's `id` is its anchor on /writing
// (e.g. /writing#vascan-cre8ives-launch): the homepage links to them, so keep them stable.

import { THISDAY_URL } from './caseStudies.js';

const X = 'https://x.com/ETAPinsure/status/';

export const ARTWORK = [
  { title: 'Safe-driving rewards', quote: 'Getting Safe Driving Rewards from ETAP as you pull up.', img: 'safe-driving', alt: "ETAP social post: a man holding a phone and a giant shawarma, headline 'For those who want more.'", href: X + '1567159960529682435' },
  { title: 'Football is back!', quote: 'Download ETAP to get a cover in under 90 seconds!', img: 'football', alt: "ETAP social post: a football on the touchline, headline 'Car insurance, easy as a tap-in.'", href: X + '1555581198063521793' },
  { title: 'Insurance, made simple', quote: 'Nobody believed food could be made in two minutes… then it was done.', img: 'noodles', alt: "ETAP social post: illustration of a woman cooking noodles, headline 'Instant Noodles. Instant Insurance.'", href: X + '1577306819810279425' },
  { title: 'Customer Service Week', quote: 'We remain committed to revolutionising the insurance industry, one claim at a time.', img: 'customer-service-week', alt: "ETAP social post: a red umbrella in the rain, headline 'We have always got you covered.'", href: X + '1578386661393813507' },
];

export const SAMPLES = [
  {
    group: 'ETAP · ads & education',
    items: [
      { id: 'etap-car-insurance', kind: 'PRODUCT BENEFIT AD', title: 'Car Insurance, with ETAP', outlet: 'ETAP · X', quote: 'A cover in 90 seconds, Claims in 3 minutes, Safe Driving Points & Rewards, Flexible Payment Plans, and more.', note: 'For drivers comparing cover. The copy makes the offer easy to scan by leading with cover and claims times, then adding safe-driving rewards and flexible payments.', img: 'car-insurance', alt: "ETAP ad: a rotary phone beside a smartphone, 'ETAP offers you more.'", cta: 'VIEW ORIGINAL POST ON X', href: X + '1565310397716074497' },
      { id: 'etap-nine-lives', kind: 'BEHAVIOUR-LED AD', title: "You don't have nine lives", outlet: 'ETAP · X', quote: 'Drive safely, and we will reward you.', note: 'For motorists. The nine-lives hook makes the safety message memorable, then gives drivers a positive reason to change their behaviour.', img: 'nine-lives', alt: "ETAP ad: a cat in a car wing mirror, 'You don't have nine lives.'", cta: 'VIEW ORIGINAL POST ON X', href: X + '1562454071780712450' },
      { id: 'etap-extension', kind: 'BRAND POSITIONING AD', title: 'The extension to more: plug in!', outlet: 'ETAP · X', quote: "Your insurance shouldn't be just a yearly contribution to an underwriter's bottom line. It can be more.", note: 'For car owners who see insurance as an annual obligation. The opening challenges that perception and gives readers a reason to reconsider what they get from their cover.', img: 'extension', alt: "ETAP and MTN ad: a pink extension cable, 'The extension to more, plug in!'", cta: 'VIEW ORIGINAL POST ON X', href: X + '1559873692028600320' },
      { id: 'etap-lagos-traffic-laws', kind: 'EDUCATIONAL SOCIAL COPY', title: '#LagosTrafficLaws', outlet: 'ETAP · X', quote: "We're introducing a new series called #LagosTrafficLaws to keep you updated on traffic offences and their punishments.", note: 'For Lagos drivers. A recurring series gives the brand a practical reason to show up in the feed and sets a clear expectation for readers.', img: 'lagos-traffic-laws', alt: "ETAP post from the #LagosTrafficLaws series: 'Disobeying the traffic lights, 3 months.'", cta: 'VIEW ORIGINAL POST ON X', href: X + '1572572705509220354' },
    ],
  },
  {
    group: 'Editorial & explainers',
    items: [
      { id: 'pramie-friends-to-founders', kind: 'STARTUP EDITORIAL', title: 'From Friends to Founders', outlet: 'The Pramie Pub', quote: 'Starting a startup is an exhilarating journey that involves innovation, collaboration, and relentless drive.', note: 'For people starting a company with friends. The article uses a relatable premise to introduce the practical questions founders face when working with partners.', cta: 'READ THE PRAMIE ARTICLE', href: 'https://blog.pramie.tech/from-friends-to-founders-a426b7ff4b54' },
      { id: 'medium-inflation', kind: 'FINANCIAL EXPLAINER', title: 'Inflation: How It Affects Your Wealth and Financial Future', outlet: 'Medium', quote: 'As the cost of goods and services rises, your purchasing power decreases, and this makes long-term financial planning more challenging.', note: 'For general readers, with Nigerian context. The article starts with purchasing power, then connects inflation to everyday decisions about savings, debt and investment.', cta: 'READ THE MEDIUM ARTICLE', href: 'https://medium.com/@folabomiamoo/inflation-c8f4b006c357' },
    ],
  },
  {
    group: 'Vascan · email & B2B',
    items: [
      { id: 'vascan-world-is-going-digital', kind: 'PROMOTIONAL NEWSLETTER', title: 'The World is Going Digital', outlet: 'Vascan · Blank Spaces newsletter', quote: 'Digitise all your art processes today and we have a free plan to get you started!', note: 'For art businesses considering a move online. The email gives readers a low-commitment first step and uses conversational language to make the offer feel approachable.', img: 'newsletter-digital', wide: true, height: 562, alt: 'Vascan pricing plans from the newsletter', cta: 'READ THE NEWSLETTER', href: 'https://vascan.substack.com/p/the-world-is-going-digital' },
      { id: 'thisday-vascan', kind: 'B2B POSITIONING', title: 'Art Galleries in Nigeria: Adapting to Digital Landscape with Vascan', outlet: 'Vascan · THISDAY', quote: 'The traditional art gallery experience is evolving, and Nigerian galleries are embracing digital transformation to stay ahead.', note: 'For gallery owners and arts organisations. The feature ties virtual exhibitions and inventory tools to practical concerns such as reaching collectors and managing collections. Published by THISDAY with the author credit Abdulwahab Olúfọlábòmí Sanuth.', img: 'thisday-vascan', alt: "Vascan homepage: 'Empowering Art Galleries & Businesses to Thrive in the Digital Age'", cta: 'READ IT ON THISDAY', href: THISDAY_URL },
      { id: 'vascan-cre8ives-launch', kind: 'PRODUCT LAUNCH EMAIL', title: 'Vascan for Cre8ives Is Live.', outlet: 'Vascan · Blank Spaces newsletter', quote: "This isn't just about aesthetics. It's about access.", note: 'For artists and other creatives whose work is scattered across folders and social feeds. The launch email turns that frustration into a reason to build a portfolio, then gives readers a signup link and a walkthrough.', img: 'cre8ives-launch', wide: true, height: 563, alt: "Launch email graphic: 'Better Stage' with creatives at work", cta: 'READ THE LAUNCH NEWSLETTER', href: 'https://vascan.substack.com/p/vascan-for-cre8ives-is-live-d2f' },
    ],
  },
];

export const VIDEO = {
  id: 'etap-driving-in-lagos',
  title: 'Driving in Lagos',
  outlet: 'ETAP · featuring @officiallyk10',
  quote: 'Driving in Lagos should come with a manual.',
  note: 'The campaign pairs a joke about Lagos driving with practical safety tips from a local creator.',
  contribution: 'collaborated on the influencer video campaign.',
  img: 'driving-in-lagos',
  alt: 'Video thumbnail: a creator meditating cross-legged on a yoga mat among plants',
  cta: 'WATCH THE ORIGINAL VIDEO ON X',
  href: X + '1570838683695321089',
};

export const AREAS = [
  ['TECHNOLOGY & SOFTWARE', 'research-led articles, product documentation, software content, technical explainers and thought leadership.'],
  ['FINTECH & FINANCIAL SERVICES', 'content on financial products, customer education, business strategy and financial services.'],
  ['INSURANCE & INSURTECH', 'ux writing, product education, marketing communication and customer-facing content for digital insurance.'],
  ['ART & CREATIVE INDUSTRIES', 'artist features, interviews, exhibition coverage, industry commentary and editorial storytelling.'],
  ['PRODUCT & BUSINESS COMMUNICATION', 'website messaging, product narratives, launch content, sales enablement, business articles and campaigns.'],
];
