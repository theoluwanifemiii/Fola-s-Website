import { Link } from 'react-router-dom';
import Ghost from '../components/Ghost.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import Marker from '../components/Marker.jsx';
import FooterLine, { COPYRIGHT, MEDIUM_URL } from '../components/FooterLine.jsx';
import { TagList } from '../components/Tags.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { CountUp, SplitWords } from '../components/Motion.jsx';

const CORNER_PUB_URL = 'https://medium.com/folas-corner';
const SHOP_URL = 'https://buymeacoffee.com/folabomiamoo/extras';

const BOOKS = [
  { title: 'THE TWO SIDES OF LOVE', meta: '2019 · love, told by both lovers', cover: 'two-sides-of-love', href: 'https://www.amazon.com/dp/B082MPJJKJ' },
  { title: 'LOVE STORIES IN A PANDEMIC', meta: '2020 · love poems', cover: 'love-stories-in-a-pandemic', href: 'https://www.kobo.com/us/en/ebook/love-stories-in-a-pandemic' },
  { title: 'ALONE, IN THE DARK', meta: 'poems centred on depression', cover: 'alone-in-the-dark', href: 'https://www.amazon.com/dp/B08C22Z3XW' },
  { title: 'A COLD EMBRACE', meta: 'six poems, with chinelo · free', cover: 'a-cold-embrace', href: SHOP_URL },
  { title: 'COLOURS OF THE HEART', meta: '2021 · love, colour, illustrated', cover: 'colours-of-the-heart', href: 'https://www.amazon.com/dp/B08W416H8X' },
  { title: 'THE VALENTINE NOTES IV', meta: 'the 13th collection', cover: 'valentine-notes-iv', href: SHOP_URL },
  { title: 'THE VALENTINE NOTES V', meta: 'the 14th collection', cover: 'valentine-notes-v', href: SHOP_URL },
];
const MORE_IN_SHOP = 14 - BOOKS.length;

const ARCHIVE = [
  { name: 'FICTION', text: "for the stories that won't leave me alone. relationships, choices, memory and regret. some are quiet. others are much less forgiving.", cta: 'READ ON MEDIUM →', href: MEDIUM_URL },
  { name: 'NONFICTION', text: 'observations, experiences and occasional complaints. occasionally, i even arrive at a conclusion.', cta: 'READ ON MEDIUM →', href: MEDIUM_URL },
  { name: 'POETRY', text: "a few words can carry quite a lot. standalone poems on love, loss, hope and nostalgia, collected in fọlá's corner.", cta: 'READ THE POEMS →', href: CORNER_PUB_URL },
  { name: 'BOOKS', text: 'fourteen published anthologies, with descriptions and where to buy them.', cta: 'SEE THE SHELF →', href: '#shelf' },
];

const RECENT = [
  { kind: 'NONFICTION', title: 'When an Expressway Starts Going Both Ways on Both Sides', date: 'sep 2026', href: 'https://medium.com/pen-with-paper/when-an-expressway-starts-going-both-ways-on-both-sides-c49ec94b517f' },
  { kind: 'NONFICTION', title: 'Dead Streaks & Dark Rooms', date: 'sep 2026', href: 'https://medium.com/catharsis-chronicles/dead-streaks-dark-rooms-e6f5df62a985' },
  { kind: 'FICTION', title: 'The Key That Still Worked', date: 'jul 2026', href: 'https://medium.com/tantalizing-tales/the-key-that-still-worked-dede41615cd4' },
  { kind: 'POETRY', title: 'Dewdrop', date: 'may 2026', href: 'https://medium.com/loose-words/dewdrop-5f6ed1373222' },
  { kind: 'NONFICTION', title: 'A Quiet Exit', date: 'apr 2026', href: 'https://medium.com/pen-with-paper/a-quiet-exit-8886638d2f35' },
  { kind: 'POETRY', title: 'Things My Mother Told Me', date: 'mar 2025', href: 'https://medium.com/folas-corner/things-my-mother-told-me-277a5102743f' },
];

const external = { target: '_blank', rel: 'noopener noreferrer' };

function Book({ book }) {
  return (
    <a className="book" href={book.href} {...external}>
      <div className="book__cover book__cover--img">
        <img src={`/img/books/${book.cover}.jpg`} alt="" width="600" height="900" loading="lazy" />
      </div>
      <div className="book__caption">
        <p>{book.title}</p>
        <p>{book.meta}</p>
      </div>
    </a>
  );
}

function MoreBooks() {
  return (
    <a className="book" href={SHOP_URL} {...external}>
      <div className="book__cover book__cover--more">
        <span className="book__no">+{MORE_IN_SHOP}</span>
        <p className="book__title">{MORE_IN_SHOP} MORE ON THE SHELF</p>
        <p className="book__author">SEE THE FULL SHOP →</p>
      </div>
      <div className="book__caption">
        <p>THE FULL COLLECTION</p>
        <p>all 14 ebooks, in one shop</p>
      </div>
    </a>
  );
}

export default function Corner() {
  usePageTitle("Fọlá's Corner · Fọlábòmí");
  return (
    <>
      <div className="intro">
        <Ghost size="clamp(100px, 22vw, 340px)">POETRY</Ghost>
        <SiteHeader current="corner" talkHref="/#contact" />
        <section className="page-intro corner-intro">
          <div className="page-intro__main">
            <Marker>the less corporate side</Marker>
            <h1 className="corner-title" data-reveal style={{ '--d': 200 }}>FỌLÁ'S<br />CORNER</h1>
            <p className="corner-lede" data-reveal style={{ '--d': 450 }}>because there's more to me than product roadmaps, business strategies and spreadsheets.</p>
          </div>
          <div className="corner-aside" data-reveal style={{ '--d': 600 }}>
            <TagList items={['POET', 'STORYTELLER', 'READER', 'OVERTHINKER']} solidFirst reveal={false} />
            <p className="body-sm" style={{ lineHeight: 1.6, maxWidth: '46ch' }}>
              years of writing about love, longing, grief, vulnerability and the strange things people do to themselves
              and one another. sometimes it becomes poetry. sometimes fiction. sometimes essays about ordinary things that
              turn out to be anything but.
            </p>
          </div>
        </section>
      </div>

      <main>
        <section id="shelf" className="section section--rule">
          <div className="section-head">
            <div className="shelf-head">
              <p className="big-number accent" style={{ lineHeight: 0.8 }}><CountUp to={14} duration={1000} /></p>
              <h2 data-reveal style={{ '--d': 200 }}>POETRY COLLECTIONS. ONE SHELF.</h2>
            </div>
            <p className="shelf-note" data-reveal="write">apparently one wasn't enough</p>
          </div>

          <div className="grid-cards shelf" data-reveal="stagger">
            {BOOKS.map((b) => <Book key={b.title} book={b} />)}
            <MoreBooks />
          </div>

          <div className="shelf-foot">
            <a className="btn btn--solid" href={SHOP_URL} {...external}>BROWSE &amp; BUY THE COLLECTIONS →</a>
          </div>
        </section>

        <section id="archive" className="section section--flush-top">
          <h2 className="display" style={{ marginBottom: 32 }} data-reveal>THE ARCHIVE</h2>
          <div style={{ border: '1px solid var(--ink)' }} data-reveal="stagger" >
            {ARCHIVE.map((row) => {
              const content = (
                <>
                  <span className="archive__name">{row.name}</span>
                  <span className="archive__desc">{row.text}</span>
                  <span className="tag">{row.cta.replace(' →', '')} <span className="arrow">→</span></span>
                </>
              );
              // In-page links go through the router so ScrollManager gives them their own history entry.
              return row.href.startsWith('#')
                ? <Link key={row.name} className="archive__row" to={row.href}>{content}</Link>
                : <a key={row.name} className="archive__row" href={row.href} {...external}>{content}</a>;
            })}
          </div>

          <h3 className="h-block recent__head" data-reveal>LATELY ON MEDIUM</h3>
          <ul className="rows recent" data-reveal="stagger">
            {RECENT.map((r) => (
              <li key={r.href}>
                <a href={r.href} {...external}>
                  <span className="tag tag--xs">{r.kind}</span>
                  <span className="recent__title">{r.title}</span>
                  <span className="recent__date">{r.date} <span className="arrow">→</span></span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="dark confession">
        <Marker tone="dark">a small confession</Marker>
        <SplitWords className="statement" text="I LOVE WORDS. THAT'S PROBABLY WHY I HAVEN'T STOPPED WRITING. AND I DON'T INTEND TO." />
        <div className="tags" style={{ marginTop: 40 }}>
          <Link className="btn btn--light" to="/">← BACK TO THE DAY JOB</Link>
          <a className="btn" href={MEDIUM_URL} {...external}>MEDIUM</a>
        </div>
        <FooterLine>
          <p>{COPYRIGHT} · LAGOS, NIGERIA</p>
        </FooterLine>
      </footer>
    </>
  );
}
