import { Link, Navigate, useParams } from 'react-router-dom';
import Ghost from '../components/Ghost.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import Marker from '../components/Marker.jsx';
import NumberedCards from '../components/NumberedCards.jsx';
import FooterLine, { COPYRIGHT, CV_URL } from '../components/FooterLine.jsx';
import { Tag } from '../components/Tags.jsx';
import ContactDetails from '../components/ContactDetails.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { SplitWords } from '../components/Motion.jsx';
import { CASE_STUDIES, CASE_TEASERS } from '../data/caseStudies.js';

/** The last section of a case study's main content, on a light band. */
export function NextCase({ slug }) {
  const next = CASE_TEASERS[slug];
  return (
    <section className="contact-strip">
      <Link className="next-case" to={`/work/${slug}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <p className="eyebrow">NEXT CASE STUDY</p>
          <p className="next-case__name" data-reveal>{next.name}</p>
          <p className="body-sm">{next.line}</p>
        </div>
        <ArrowRight />
      </Link>
    </section>
  );
}

/** The dark contact block that LET'S TALK scrolls to. */
export function CaseFooter() {
  return (
    <footer id="contact" className="dark contact-strip">
      <div className="contact-strip__row">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Marker tone="dark">say hello</Marker>
          <div data-reveal>
            <ContactDetails>
              <a className="btn" href={CV_URL} target="_blank" rel="noopener noreferrer">VIEW CV</a>
            </ContactDetails>
          </div>
        </div>
      </div>
      <FooterLine>
        <p>{COPYRIGHT}</p>
        <p>LAGOS, NIGERIA</p>
      </FooterLine>
    </footer>
  );
}

/** One documented decision: what was decided, what it rested on, and what changed as a result. */
export function Decision({ decision }) {
  const rows = [
    ['THE DECISION', [decision.made]],
    ['WHAT IT WAS BASED ON', decision.basis],
    ['WHAT CHANGED', [decision.changed]],
    ['MY PART', [decision.part]],
  ];
  return (
    <section className="section" style={{ paddingBottom: 0 }}>
      <div className="section-head" style={{ marginBottom: 32 }}>
        <h2 className="display" data-reveal>ONE DECISION, UP CLOSE</h2>
        <Tag size="sm" accent>IMPLEMENTED</Tag>
      </div>
      <dl className="meta-grid decision" data-reveal="stagger">
        {rows.map(([term, lines]) => (
          <div key={term}>
            <dt>{term}</dt>
            {lines.map((line) => <dd key={line}>{line}</dd>)}
          </div>
        ))}
      </dl>
    </section>
  );
}

function Outcomes({ outcomes }) {
  const { heading, stats, text } = outcomes;
  return (
    <section className="section side-by-side outcomes" style={{ paddingBottom: 0 }}>
      <div className="outcomes__stat">
        <h2 className="h-block">{heading}</h2>
      </div>
      <div>
        {stats && (
          <div className="grid-cards stat-grid" style={{ '--min': '300px' }}>
            {stats.map((s) => (
              <div className="card" key={s.label}>
                <p className="stat__num">{s.value}<span className="accent">+</span></p>
                <p className="body-sm">{s.label}</p>
              </div>
            ))}
          </div>
        )}
        {text && <p className="body" style={{ maxWidth: '58ch' }} data-reveal>{text}</p>}
      </div>
    </section>
  );
}

/** Remounts the page per slug so scroll reveals replay when moving between case studies. */
export default function CaseStudyRoute() {
  const { slug } = useParams();
  return <CaseStudy key={slug} slug={slug} />;
}

function CaseStudy({ slug }) {
  const study = CASE_STUDIES[slug];
  if (!study) return <Navigate to="/#work" replace />;

  return (
    <>
      <div className="intro">
        <Ghost size="clamp(80px, 17vw, 270px)">{study.ghost}</Ghost>
        <SiteHeader current="work" />
        <section className="case-intro">
          <Link className="link-plain" to="/#work" style={{ alignSelf: 'flex-start' }}>← ALL WORK</Link>
          <Marker>{study.marker}</Marker>
          <SplitWords as="h1" className="case-title" text={study.title} />
          <dl className="meta-grid" data-reveal="stagger" style={{ '--d': 500 }}>
            {study.meta.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <main>
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="grid-cards" style={{ '--min': '460px', '--step': '120ms' }} data-reveal="stagger">
            {study.intro.map((block) => (
              <div className="card card--roomy" key={block.heading}>
                <h2 className="h-block">{block.heading}</h2>
                <p className="body">{block.text}</p>
              </div>
            ))}
          </div>
        </section>

        {study.figure && (
          <figure className="section project-figure">
            <a href={study.figure.src}><img src={study.figure.src} width="1920" height="1204" alt={study.figure.alt} loading="lazy" /></a>
            <figcaption className="body-sm">{study.figure.caption}</figcaption>
          </figure>
        )}

        {study.photos && (
          <section className="photo-pair photo-pair--square grid-cards" style={{ '--min': '420px', '--step': '150ms' }} data-reveal="stagger">
            {study.photos.map((ph) => (
              <img key={ph.src} className="photo" src={ph.src} width="768" height="1024" alt={ph.alt} style={{ objectPosition: ph.position }} loading="lazy" />
            ))}
          </section>
        )}

        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="section-head" style={{ marginBottom: 32 }}>
            <h2 className="display" data-reveal>{study.cards.heading}</h2>
            <Marker small style={{ fontSize: 28, alignSelf: 'auto' }}>{study.cards.marker}</Marker>
          </div>
          <NumberedCards items={study.cards.items} />
        </section>

        {study.contributions && (
          <section className="section side-by-side outcomes" style={{ paddingBottom: 0 }}>
            <h2 className="h-block">{study.contributions.heading}</h2>
            <ul className="rows" data-reveal="stagger">
              {study.contributions.items.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </section>
        )}

        {study.outcomes && <Outcomes outcomes={study.outcomes} />}

        {study.decision && <Decision decision={study.decision} />}

        {(study.press || study.links) && (
          <section className="section" style={{ paddingBottom: 0 }}>
            {study.press && (
              <a className="press-card" href={study.press.href} target="_blank" rel="noopener noreferrer" data-reveal>
                <p className="eyebrow">IN THE PRESS · {study.press.outlet} · {study.press.year}</p>
                <p className="press-card__title">{study.press.title}</p>
                <p className="body-sm">{study.press.note}</p>
                <span className="tag">READ ON {study.press.outlet} <span className="arrow">&nbsp;→</span></span>
              </a>
            )}
            {study.links && (
              <div className="tags" style={{ marginTop: study.press ? 20 : 0 }}>
                {study.links.map((l) => (
                  <a key={l.href} className="btn btn--solid" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} <span className="arrow">&nbsp;→</span>
                  </a>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="dark section lesson">
          <Marker tone="dark">lesson learnt</Marker>
          <SplitWords as="blockquote" className="statement" text={study.lesson} />
        </section>

        <NextCase slug={study.next} />
      </main>

      <CaseFooter />
    </>
  );
}
