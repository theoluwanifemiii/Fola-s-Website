import Ghost from '../components/Ghost.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import Marker from '../components/Marker.jsx';
import WorkCard from '../components/WorkCard.jsx';
import FooterLine, { COPYRIGHT, EMAIL, CV_URL } from '../components/FooterLine.jsx';
import ContactDetails from '../components/ContactDetails.jsx';
import { Tag, TagList } from '../components/Tags.jsx';
import { ArrowDown } from '../components/Icons.jsx';
import usePageTitle from '../components/usePageTitle.js';
import Ticker from '../components/Ticker.jsx';
import { Link } from 'react-router-dom';
import { ARTWORK } from '../data/writing.js';
import { useDraggable, SplitWords } from '../components/Motion.jsx';

const ROLES = ['PRODUCT MANAGER', 'PRODUCT MARKETER', 'OPERATIONS', 'WRITER', '11+ YEARS', 'LAGOS, NIGERIA'];
const SKILLS = ['GO TO MARKET', 'USER RESEARCH', 'ROADMAPS', 'POSITIONING', 'PROCESS DESIGN', 'STAKEHOLDERS', 'UX WRITING', 'CONTENT STRATEGY'];

function Hero() {
  const tagRef = useDraggable();
  return (
    <div className="intro hero">
      <Ghost>ABDULWAHAB</Ghost>
      <SiteHeader />

      <section className="hero__body">
        <div className="hero__col">
          <p className="hero__me">ME</p>
          <div className="tags" data-reveal="stagger" style={{ '--d': 350 }}>
            {ROLES.map((r) => <Tag key={r}>{r}</Tag>)}
            <Link className="tag tag--accent" to="#contact">OPEN TO ROLES</Link>
          </div>
          <p className="hero__bio" data-reveal style={{ '--d': 650 }}>
            i started out in audit and investment research, spent years writing for tech, insurance and finance, then
            moved deeper into building products. i co-founded vascan and pramie, ran operations at halvest, and today i
            lead product marketing at medicare supply chain. somewhere in between, i published 14 poetry collections.
          </p>
          <div className="tags" data-reveal style={{ '--d': 650 }}>
            <a className="btn btn--solid" href={`mailto:${EMAIL}`}>EMAIL ME</a>
            <a className="btn" href={CV_URL} target="_blank" rel="noopener noreferrer">VIEW CV</a>
          </div>
        </div>

        <div className="hero__portrait">
          <img src="/img/hero-portrait.png" width="1003" height="884" alt="Fọlábòmí in his fila cap and printed agbada, smiling" />
          <h1 className="name-tag" ref={tagRef}>
            <span className="name-tag__hello">HELLO!</span>{' '}
            <span className="name-tag__sub">my name is</span>{' '}
            <span className="name-tag__name">FỌLÁBÒMÍ</span>
          </h1>
          <p className="name-tag__hint" aria-hidden="true">drag me ↓</p>
        </div>

        <div className="hero__col hero__col--right" data-reveal="stagger" style={{ '--d': 500, '--step': '120ms' }}>
          <div className="facts">
            <h2 className="h-block">EXPERIENCE</h2>
            <p><strong>medicare supply chain</strong> (now)<br />product marketing &amp; app operations</p>
            <p><strong>halvest financial technologies</strong><br />business &amp; operations manager</p>
            <p><strong>vascan</strong> co-founder, product &amp; growth</p>
            <p><strong>pramie technologies</strong> co-founder, product &amp; ops</p>
          </div>
          <div className="facts">
            <h2 className="h-block">WRITING</h2>
            <p><strong>14 poetry collections</strong> published as ebooks<br /><strong>fiction &amp; nonfiction</strong> on medium</p>
          </div>
          <div className="facts">
            <h2 className="h-block">SKILLS</h2>
            <TagList items={SKILLS} size="sm" reveal={false} />
          </div>
        </div>
      </section>

      <Link className="link-plain hero__scroll" to="#work" data-reveal style={{ '--d': 1200 }}>
        SCROLL FOR THE WORK <ArrowDown />
      </Link>
    </div>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="section section--rule">
      <div className="section-head">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Marker>the receipts</Marker>
          <h2 className="display" style={{ fontSize: 'clamp(48px, 7vw, 108px)' }} data-reveal>SELECTED WORK</h2>
        </div>
        <p className="section-head__note" data-reveal style={{ '--d': 150 }}>
          products, launches and operations i've helped build, take to market and improve. click any project for the full story.
        </p>
      </div>

      <div className="grid-cards work-grid" style={{ '--gap': '20px', '--step': '120ms' }} data-reveal="stagger">
        <WorkCard
          to="/work/medicare"
          tags={['PRODUCT MARKETING', 'USER RESEARCH', 'APP OPS']}
          title="MEDICARE SUPPLY CHAIN"
          text="taking a b2b pharmaceutical marketplace to market. 100+ pharmacies researched to shape the product and the launch."
          media={
            <div className="work-card__media work-card__media--photo">
              <img src="/img/medicare-poor-timing.jpg" alt="Fọlábòmí presenting a slide titled Reason 7: Poor Timing" style={{ objectPosition: '40% 35%' }} />
              <span className="sticker work-card__badge">NOW</span>
            </div>
          }
        />

        <WorkCard
          to="/work/vascan"
          tags={['CO-FOUNDER', 'PRODUCT OWNERSHIP', 'GROWTH']}
          title="VASCAN"
          text="four products, one art-tech ecosystem. 150+ businesses, 900+ creatives and 2,500+ artworks on the platform."
          media={
            <div className="work-card__media work-card__media--photo work-card__media--pair">
              <img src="/img/vascan-gallery.jpg" alt="In a vascan t-shirt between two paintings at a gallery" style={{ objectPosition: '50% 55%' }} loading="lazy" />
              <img src="/img/vascan-sculpture.jpg" alt="Looking up at a metal giraffe sculpture at an art fair" style={{ objectPosition: '50% 45%' }} loading="lazy" />
            </div>
          }
        />

        <WorkCard
          to="/work/halvest"
          tags={['BUSINESS OPERATIONS', 'PROJECT DELIVERY', 'FINTECH']}
          title="HALVEST"
          text="a fintech website redesign, run from first requirements to final handover, with leadership and an outside vendor kept in step."
          media={
            <div className="work-card__media">
              <Ghost>HALVEST</Ghost>
              <div className="flow">
                {['REQUIREMENTS', 'VENDORS', 'REVIEWS'].map((step) => (
                  <span key={step} style={{ display: 'contents' }}>
                    <span className="tile">{step}</span>
                    <span className="flow__arrow" aria-hidden="true">→</span>
                  </span>
                ))}
                <span className="tile tile--solid">DELIVERED</span>
              </div>
            </div>
          }
        />

        <WorkCard
          to="/work/a-blank-canvas"
          tags={['CO-FOUNDER', 'CONTENT STRATEGY', 'COMMUNITY']}
          title="A BLANK CANVAS"
          text="an art media platform of articles, interviews, podcasts and webinars. 25,000+ reads in 2026, up from 15,000+ in 2025."
          media={
            <div className="work-card__media">
              <p className="work-card__quote">art is more than the work on the wall</p>
            </div>
          }
        />

        <WorkCard
          to="/work/pramie-pub"
          tags={['CO-FOUNDER', 'EDITORIAL STRATEGY', 'CONTENT OPERATIONS']}
          title="THE PRAMIE PUB"
          text="an editorial platform for technology enthusiasts. 1,000+ monthly views and 17+ monthly reading hours."
          media={
            <div className="work-card__media">
              <Ghost>PRAMIE</Ghost>
              <div className="flow">
                {['EDITORIAL PROCESS', 'CONTRIBUTORS'].map((step) => (
                  <span key={step} style={{ display: 'contents' }}>
                    <span className="tile">{step}</span>
                    <span className="flow__arrow" aria-hidden="true">→</span>
                  </span>
                ))}
                <span className="tile tile--solid">AUDIENCE</span>
              </div>
            </div>
          }
        />
      </div>
    </section>
  );
}

function WritingTeaser() {
  return (
    <section id="writing" className="section section--rule">
      <div className="section-head">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Marker>the words</Marker>
          <h2 className="display" style={{ fontSize: 'clamp(48px, 7vw, 108px)' }} data-reveal>COPYWRITING</h2>
        </div>
        <p className="section-head__note" data-reveal style={{ '--d': 150 }}>
          campaigns, explainers, newsletters and launch emails for insurance, fintech and art-tech. nine samples, with the original posts to match.
        </p>
      </div>
      <div className="grid-cards teaser-grid" style={{ '--min': '200px', '--gap': '12px', '--step': '100ms' }} data-reveal="stagger">
        {ARTWORK.map((a) => (
          <Link key={a.img} to="/writing" className="teaser-tile" aria-label={a.title}>
            <img src={`/img/writing/${a.img}.jpg`} alt="" width="1000" height="1000" loading="lazy" />
          </Link>
        ))}
      </div>
      <div className="tags" style={{ marginTop: 28 }}>
        <Link className="btn btn--solid" to="/writing">SEE THE COPYWRITING PORTFOLIO <span className="arrow">&nbsp;→</span></Link>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="dark contact">
      <Ghost>LET'S TALK</Ghost>
      <div className="contact__inner">
        <div className="contact__pitch">
          <Marker tone="dark">write me!</Marker>
          <SplitWords as="h2" text="OPEN TO PRODUCT, MARKETING & OPS ROLES." />
          <p className="contact__lede" data-reveal style={{ '--d': 300 }}>building something interesting? tell me what you're building. i'd love to hear about it.</p>
        </div>
        <div className="contact__links" data-reveal style={{ '--d': 400 }}>
          <ContactDetails>
            <a className="btn" href={CV_URL} target="_blank" rel="noopener noreferrer">VIEW CV</a>
          </ContactDetails>
        </div>
      </div>
      <FooterLine>
        <p>{COPYRIGHT}</p>
        <p>BUILDING PRODUCTS. SOLVING PROBLEMS. TELLING STORIES.</p>
        <p>LAGOS, NIGERIA</p>
      </FooterLine>
    </footer>
  );
}

export default function Home() {
  usePageTitle('Fọlábòmí · Product, marketing & operations');
  return (
    <>
      <Hero />
      <Ticker items={['PRODUCT MANAGER', 'building things', 'PRODUCT MARKETER', 'taking them to market', 'OPERATIONS', 'keeping them running', 'WRITER', 'telling the story', 'POET', '14 collections']} />
      <main>
        <SelectedWork />
        <WritingTeaser />
      </main>
      <Contact />
    </>
  );
}
