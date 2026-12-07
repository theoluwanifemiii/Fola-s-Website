import { Link } from 'react-router-dom';


export default function SiteHeader({ current, talkHref = '#contact' }) {
  const aria = (key) => (current === key ? { 'aria-current': 'page' } : {});
  return (
    <header className="site-header">
      <Link className="logo" to="/" aria-label="Fọlábòmí Àmọ̀ó, home">
        <img src="/img/logo.png" width="111" height="25" alt="Fọlábòmí Àmọ̀ó" />
      </Link>
      <nav className="nav" aria-label="Main">
        <Link className="nav__link" to="/#work" {...aria('work')}>WORK</Link>
        <Link className="nav__link" to="/about" {...aria('about')}>ABOUT</Link>
        <Link className="nav__link" to="/writing" {...aria('writing')}>COPYWRITING</Link>
        <Link className="nav__link" to="/corner" {...aria('corner')}>FỌLÁ'S CORNER</Link>
        <Link className="nav__link nav__link--cta" to={talkHref}>LET'S TALK</Link>
      </nav>
    </header>
  );
}
