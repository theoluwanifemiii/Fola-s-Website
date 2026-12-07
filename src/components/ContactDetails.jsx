import { EMAIL, PHONE, PHONE_DISPLAY, LINKEDIN_URL, X_URL, INSTAGRAM_URL, MEDIUM_URL, COFFEE_URL } from './FooterLine.jsx';
import { Phone, Mail, LinkedIn, XLogo, Instagram, Medium, Coffee } from './Icons.jsx';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const LINKS = [
  { label: `Call ${PHONE_DISPLAY}`, href: `tel:${PHONE}`, Icon: Phone },
  { label: `Email ${EMAIL}`, href: `mailto:${EMAIL}`, Icon: Mail },
  { label: 'LinkedIn', href: LINKEDIN_URL, Icon: LinkedIn, external: true },
  { label: 'X (Twitter)', href: X_URL, Icon: XLogo, external: true },
  { label: 'Instagram', href: INSTAGRAM_URL, Icon: Instagram, external: true },
  { label: 'Medium', href: MEDIUM_URL, Icon: Medium, external: true },
];

// Email and phone, then one row of icon links. Sits inside a dark footer.
export default function ContactDetails({ children }) {
  return (
    <div className="contact-details">
      <div className="contact-details__lines">
        <a className="contact-details__email" href={`mailto:${EMAIL}`}>{EMAIL.toUpperCase()}</a>
        <a className="contact-details__phone" href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
      </div>
      <ul className="icon-links" aria-label="Contact and social links">
        {LINKS.map(({ label, href, Icon, external: ext }) => (
          <li key={href}>
            <a className="icon-link" href={href} aria-label={label} title={label} {...(ext ? external : {})}>
              <Icon />
            </a>
          </li>
        ))}
      </ul>
      <div className="tags">
        <a className="btn btn--light btn--icon" href={COFFEE_URL} {...external}><Coffee size={18} /> BUY ME A COFFEE</a>
        {children}
      </div>
    </div>
  );
}
