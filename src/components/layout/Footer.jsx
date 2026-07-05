import { Link } from 'react-router-dom'
import { FiBriefcase, FiLayers, FiRefreshCw, FiBox, FiUser, FiMail } from 'react-icons/fi'
import { FaInstagram, FaDribbble, FaLinkedin } from 'react-icons/fa'
import { BRAND } from '@constants'

/* One row of icon + label links across the top-right of the footer,
   matching Work / Library / Process / Services / About / Contact. */
const FOOTER_ICON_LINKS = [
  { label: 'Work',     href: '/#work',     Icon: FiBriefcase },
  { label: 'Library',  href: '/library',   Icon: FiLayers },
  { label: 'Process',  href: '/#process',  Icon: FiRefreshCw },
  { label: 'Services', href: '/#work',     Icon: FiBox },
  { label: 'About',    href: '/#about',    Icon: FiUser },
  { label: 'Contact',  href: '/#contact',  Icon: FiMail },
]

const SOCIALS = [
  { label: 'Instagram', href: BRAND.instagram, Icon: FaInstagram },
  { label: 'Dribbble',  href: BRAND.dribbble,  Icon: FaDribbble },
  { label: 'LinkedIn',  href: BRAND.linkedin,  Icon: FaLinkedin },
]

const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer-glow" aria-hidden="true" />

    <div className="footer-inner">
      {/* ── Top row: brand block + icon nav ─────────────────────────── */}
      <div className="footer-top">
        <div>
          <Link to="/" className="brand-wordmark font-display font-extrabold" style={{ fontSize: '22px', letterSpacing: '-0.02em', textDecoration: 'none' }}>
            <span className="brand-s">S</span><span style={{ color: '#fff' }}>tupidesigner</span>
          </Link>
          <p className="footer-tagline">
            <span style={{ color: '#fff' }}>Stupid name. </span>
            <span style={{ color: '#FFD400' }}>Smart design.</span>
          </p>
          <p className="footer-desc">{BRAND.description}</p>
        </div>

        <nav className="footer-icon-nav">
          {FOOTER_ICON_LINKS.map(({ label, href, Icon }) => {
            const isHash = href.includes('#')
            const Tag = isHash ? 'a' : Link
            const linkProps = isHash ? { href } : { to: href }
            return (
              <Tag key={label} {...linkProps} className="footer-icon-link">
                <span className="footer-icon-circle"><Icon size={19} /></span>
                <span className="footer-icon-label">{label}</span>
                <span className="footer-icon-underline" aria-hidden="true" />
              </Tag>
            )
          })}
        </nav>
      </div>

      {/* ── Bottom row: copyright pill + socials + tagline pill ─────── */}
      <div className="footer-bottom">
        <div className="footer-copy-pill">
          <span className="footer-dot" aria-hidden="true" />
          © {BRAND.year} {BRAND.name} · {BRAND.location}
        </div>

        <div className="footer-social-row">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="footer-social-btn">
              <Icon size={16} />
            </a>
          ))}
        </div>

        <div className="footer-tagline-pill">
          <span style={{ color: 'rgba(255,255,255,0.6)' }}>Stupid name. </span>
          <span style={{ color: '#FFD400' }}>Smart design.</span>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer
