import { Link } from 'react-router-dom';
import Ghost from '../components/Ghost.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import Marker from '../components/Marker.jsx';
import NumberedCards from '../components/NumberedCards.jsx';
import { CaseFooter, NextCase } from './CaseStudy.jsx';
import { SplitWords } from '../components/Motion.jsx';

const META = [
  ['ROLE', 'product marketing & app operations manager'],
  ['INDUSTRY', 'health-tech, b2b e-commerce'],
  ['FOCUS', 'product marketing, user research, product ops, go to market'],
  ['STAGE', '0 to 1 rollout, ongoing'],
];

const WORKSTREAMS = [
  { title: 'UNDERSTANDING THE MARKET', text: 'led research with over 100 pharmacies in Abuja and over 100 in Lagos on needs, workflows and adoption barriers. the findings shaped segmentation, requirements, priorities and launch planning.' },
  { title: 'CUSTOMERS INTO PRODUCT', text: 'working with product, engineering and operations to turn market feedback into product decisions on onboarding, inventory visibility, logistics and trust.' },
  { title: 'READY FOR MARKET', text: 'positioning, website messaging, customer education, onboarding, field activation and materials for commercial teams.' },
  { title: 'APP OPERATIONS', text: 'coordinating pharmacy onboarding, supplier workflows, retention planning and customer-facing processes.' },
];

const OUTCOMES = [
  'a catalogue of 5,000+ documented pharmaceutical products',
  'positioning and go to market materials for the platform',
  'channels for gathering and sharing market feedback',
  'product requirements and operational planning for the 0 to 1 rollout',
  '“why good products fail”, presented to frame adoption as the real finish line',
];

export default function MedicareCaseStudy() {
  return (
    <>
      <div className="intro">
        <Ghost size="clamp(80px, 17vw, 270px)">MEDICARE</Ghost>
        <SiteHeader current="work" />
        <section className="case-intro">
          <Link className="link-plain" to="/#work" style={{ alignSelf: 'flex-start' }}>← ALL WORK</Link>
          <Marker>case study, now</Marker>
          <SplitWords as="h1" className="case-title" text="MEDICARE SUPPLY CHAIN: TAKING A B2B PHARMA MARKETPLACE TO MARKET" />
          <dl className="meta-grid" data-reveal="stagger" style={{ '--d': 500 }}>
            {META.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <main>
        <section className="case-hero">
          <figure data-reveal="photo">
            <img className="photo" src="/img/medicare-poor-timing.jpg" width="1800" height="1513" alt="Fọlábòmí explaining a slide titled Reason 7: Poor Timing" />
            <figcaption className="sticker">“WHY GOOD PRODUCTS FAIL”</figcaption>
          </figure>
        </section>

        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="grid-cards" style={{ '--min': '460px', '--step': '120ms' }} data-reveal="stagger">
            <div className="card card--roomy">
              <h2 className="h-block">THE CHALLENGE</h2>
              <p className="body">pharmaceutical distribution connects suppliers, distributors and pharmacies. a marketplace for it needs more than listings and checkout. it means understanding buying habits, business relationships, product availability, operational constraints and the concerns that decide adoption.</p>
            </div>
            <div className="card card--roomy">
              <h2 className="h-block">MY ROLE</h2>
              <p className="body">i lead product marketing and support app operations for a b2b pharmaceutical e-commerce platform: understanding the market, informing product decisions, building the go to market strategy and getting the business ready for adoption.</p>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="section-head" style={{ marginBottom: 32 }}>
            <h2 className="display" data-reveal>WHAT I WORKED ON</h2>
            <Marker small style={{ fontSize: 28, alignSelf: 'auto' }}>four workstreams</Marker>
          </div>
          <NumberedCards items={WORKSTREAMS} />
        </section>

        <section className="photo-pair grid-cards" style={{ '--min': '420px', '--step': '150ms' }} data-reveal="stagger">
          <img className="photo" src="/img/presenting-profile.jpg" width="1790" height="1800" alt="Fọlábòmí in profile, presenting to the team" style={{ objectPosition: '50% 30%' }} loading="lazy" />
          <img className="photo" src="/img/medicare-adoption-slide.jpg" width="1800" height="1244" alt="Fọlábòmí beside a slide reading Building gets us to launch, adoption gets us to impact" style={{ objectPosition: '35% 50%' }} loading="lazy" />
        </section>

        <section className="section side-by-side outcomes" style={{ paddingBottom: 0 }}>
          <div className="outcomes__stat">
            <h2 className="h-block">OUTCOMES SO FAR</h2>
            <p className="big-number">200<span className="accent">+</span></p>
            <p className="body-sm" style={{ lineHeight: 1.5, maxWidth: '30ch' }}>pharmacies researched to inform product and market decisions</p>
          </div>
          <ul className="rows" style={{ gap: 0 }} data-reveal="stagger">
            {OUTCOMES.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </section>

        <section className="section side-by-side" style={{ paddingBottom: 0 }}>
          <h2 className="display">BUILDING THE PRODUCT LIBRARY</h2>
          <div className="stack-copy">
            <p className="body">I led the documentation of more than <strong>5,000 pharmaceutical products</strong> for our B2B marketplace. We standardised the product details and photographed actual medicine packaging so merchants, distributors and suppliers could use the same information when listing stock.</p>
            <p className="body">We spoke with over 100 pharmacies in Abuja and over 100 in Lagos. Among those who answered our question about which images they trusted most when browsing medicines online, <strong>85% in Abuja and 79% in Lagos</strong> chose photos of actual packaging. That reinforced our decision to pair recognisable packaging with complete product details.</p>
            <p className="body">Sellers choose a product from the library and enter their price and available stock. The details and photos are already there. Pharmacies can recognise the same product across sellers and compare prices and availability.</p>
          </div>
        </section>

        <section className="dark section lesson">
          <Marker tone="dark">lesson learnt</Marker>
          <SplitWords as="blockquote" className="statement" text="GO TO MARKET GETS STRONGER WHEN IT STARTS WITH WHAT CUSTOMERS ACTUALLY DO, NOT WHAT A BUSINESS ASSUMES THEY'LL DO." />
        </section>

        <NextCase slug="vascan" />
      </main>

      <CaseFooter />
    </>
  );
}
