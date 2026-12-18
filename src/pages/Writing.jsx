import Ghost from '../components/Ghost.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import Marker from '../components/Marker.jsx';
import NumberedCards from '../components/NumberedCards.jsx';
import FooterLine, { COPYRIGHT, CLIPPINGS_URL } from '../components/FooterLine.jsx';
import ContactDetails from '../components/ContactDetails.jsx';
import { Tag } from '../components/Tags.jsx';
import { SplitWords } from '../components/Motion.jsx';
import { ARTWORK, SAMPLES, VIDEO, AREAS } from '../data/writing.js';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const src = (name) => `/img/writing/${name}.jpg`;

function Sample({ item, num }) {
  return (
    <article className="sample" id={item.id}>
      {item.img && (
        <img
          className="sample__img"
          src={src(item.img)}
          alt={item.alt}
          width="1000"
          height={item.wide ? item.height : 1000}
          style={item.wide ? { aspectRatio: '16 / 9' } : undefined}
          loading="lazy"
        />
      )}
      <div className="sample__body">
        <p className="eyebrow">{String(num).padStart(2, '0')} / {item.kind}</p>
        <h3 className="sample__title">{item.title}</h3>
        <p className="eyebrow sample__outlet">{item.outlet}</p>
        <blockquote className="sample__quote">“{item.quote}”</blockquote>
        <p className="body-sm" style={{ maxWidth: '58ch' }}>{item.note}</p>
        <a className="btn" href={item.href} {...external}>{item.cta} <span className="arrow">&nbsp;→</span></a>
      </div>
    </article>
  );
}

export default function Writing() {
  let n = 0;
  return (
    <>
      <div className="intro">
        <Ghost size="clamp(56px, 15vw, 300px)">COPYWRITING</Ghost>
        <SiteHeader current="writing" />
        <section className="page-intro">
          <div className="page-intro__main">
            <Marker>the professional side</Marker>
            <SplitWords as="h1" className="page-title" text="COPYWRITING & CONTENT PORTFOLIO" />
            <p className="page-lede" data-reveal style={{ '--d': 400 }}>Writing that explains, persuades and helps people decide.</p>
            <div className="split body" data-reveal="stagger" style={{ '--d': 600, '--step': '150ms' }}>
              <p>i start by understanding the audience. what do they already know? what are they trying to work out? why should they care? from there it's research, structure and clarity.</p>
              <p>good professional writing should be useful. it should say something meaningful without making readers work harder than they need to.</p>
            </div>
            <div className="tags" data-reveal style={{ '--d': 800 }}>
              <a className="btn btn--solid" href={CLIPPINGS_URL} {...external}>SEE IT ON CLIPPINGS.ME <span className="arrow">&nbsp;→</span></a>
            </div>
          </div>
        </section>
      </div>

      <main>
        <section className="section section--rule">
          <div className="section-head">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <Marker>etap, 2022</Marker>
              <h2 className="display" data-reveal>SOCIAL CAMPAIGN ARTWORK</h2>
            </div>
            <p className="section-head__note" data-reveal>copy for etap's car-insurance app, written to sit inside the artwork and on the post. click any one to see the original on x.</p>
          </div>
          <div className="grid-cards art-grid" style={{ '--min': '240px', '--gap': '20px' }} data-reveal="stagger">
            {ARTWORK.map((a) => (
              <a key={a.img} className="art" href={a.href} {...external}>
                <img src={src(a.img)} alt={a.alt} width="1000" height="1000" loading="lazy" />
                <div className="art__body">
                  <h3 className="h-card">{a.title.toUpperCase()}</h3>
                  <p className="body-sm">“{a.quote}”</p>
                  <p className="work-card__cta">VIEW ON X <span className="arrow">→</span></p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {SAMPLES.map((group) => (
          <section key={group.group} className="section section--flush-top">
            <div className="section-head" style={{ marginBottom: 24 }}>
              <h2 className="display" data-reveal style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}>{group.group.toUpperCase()}</h2>
            </div>
            <div className="samples" data-reveal="stagger">
              {group.items.map((item) => <Sample key={item.title} item={item} num={++n} />)}
            </div>
          </section>
        ))}

        <section className="section section--flush-top">
          <div className="section-head" style={{ marginBottom: 24 }}>
            <h2 className="display" data-reveal style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}>INFLUENCER VIDEO CAMPAIGN</h2>
          </div>
          <article className="sample sample--wide" id={VIDEO.id} data-reveal>
            <img className="sample__img" src={src(VIDEO.img)} alt={VIDEO.alt} width="960" height="540" loading="lazy" />
            <div className="sample__body">
              <h3 className="sample__title">{VIDEO.title}</h3>
              <p className="eyebrow sample__outlet">{VIDEO.outlet}</p>
              <blockquote className="sample__quote">“{VIDEO.quote}”</blockquote>
              <p className="body-sm" style={{ maxWidth: '58ch' }}>{VIDEO.note}</p>
              <Tag size="sm">CONTRIBUTION · {VIDEO.contribution.toUpperCase()}</Tag>
              <a className="btn" href={VIDEO.href} {...external}>{VIDEO.cta} <span className="arrow">&nbsp;→</span></a>
            </div>
          </article>
        </section>

        <section className="section section--rule">
          <div className="section-head" style={{ marginBottom: 32 }}>
            <h2 className="display" data-reveal>WHERE I'VE WRITTEN</h2>
            <Marker small style={{ fontSize: 28, alignSelf: 'auto' }}>five areas</Marker>
          </div>
          <NumberedCards items={AREAS.map(([title, text]) => ({ title, text }))} />
        </section>
      </main>

      <footer id="contact" className="dark contact-strip">
        <div className="contact-strip__row">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Marker tone="dark">need words?</Marker>
            <div data-reveal>
              <ContactDetails>
                <a className="btn" href={CLIPPINGS_URL} {...external}>CLIPPINGS.ME</a>
              </ContactDetails>
            </div>
          </div>
        </div>
        <FooterLine>
          <p>{COPYRIGHT} · LAGOS, NIGERIA</p>
        </FooterLine>
      </footer>
    </>
  );
}
