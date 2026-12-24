import Link from 'next/link';
import './NotFoundContent.css';

const LINKS = [
  { label: 'Films', href: '/films' },
  { label: 'Commercials', href: '/commercials' },
  { label: 'VFX', href: '/vfx' },
  { label: 'Color', href: '/color' },
  { label: 'Events', href: '/events' },
  { label: 'Social Media', href: '/social-media' },
  { label: 'Graphic Design', href: '/graphic-design' },
];

/** Shown for any page that doesn't exist, with routes back into the portfolio. */
export default function NotFoundContent() {
  return (
    <div id="work" className="not-found">
      <div className="tt-section padding-top-xlg-150 padding-bottom-xlg-150">
        <div className="tt-section-inner tt-wrap">
          <div className="tt-heading tt-heading-lg tt-heading-center">
            <h3 className="tt-heading-subtitle text-gray">Error 404</h3>
            <h1 className="tt-heading-title">This scene didn&apos;t make the cut</h1>
          </div>

          <p className="not-found-text text-gray">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Take a look at our
            work instead, or get in touch.
          </p>

          <ul className="not-found-links">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="tt-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="not-found-actions">
            <div className="tt-btn tt-btn-light-outline">
              <Link href="/" data-hover="Back to Home">
                Back to Home
              </Link>
            </div>
            <div className="tt-btn tt-btn-light-outline">
              <Link href="/contact" data-hover="Contact Us">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
