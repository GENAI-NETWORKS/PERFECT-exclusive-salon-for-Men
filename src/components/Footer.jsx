import { Phone, MapPin } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data';
import logoImg from '../assets/logo.png';
import './Footer.css';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container">
        <div className="footer-inner">
          {/* ── Brand column ── */}
          <div className="footer-brand">
            <div className="footer-logo-row">
              <img src={logoImg} alt="Cheap & Best logo" className="footer-logo-img" />
              <div>
                <div className="footer-logo">Cheap <span>&amp;</span> Best</div>
                <p className="footer-tagline">{BUSINESS.tagline}</p>
                <span className="footer-perfect-badge">PERFECT Exclusive salon for Mens</span>
              </div>
            </div>
            <address className="footer-address" style={{ fontStyle: 'normal' }}>
              {BUSINESS.address}
            </address>

            {/* Social / contact icons */}
            <div className="footer-icons" aria-label="Contact links">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="footer-icon-btn"
                aria-label={`Call ${BUSINESS.phone}`}
                title="Call Us"
              >
                <Phone size={18} />
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon-btn"
                aria-label="Get directions on Google Maps"
                title="Get Directions"
              >
                <MapPin size={18} />
              </a>
              {/* WhatsApp contact */}
              <a
                href={`https://wa.me/${BUSINESS.phoneRaw.replace('+','')}?text=Hello%20Cheap%20%26%20Best%20Salon!%20I'd%20like%20to%20know%20more%20about%20your%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon-btn footer-whatsapp-btn"
                aria-label="Chat on WhatsApp"
                title="WhatsApp Us"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* ── Navigation column ── */}
          <nav aria-label="Footer navigation">
            <div className="footer-nav-title">Quick Links</div>
            <ul className="footer-nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Hours column ── */}
          <div className="footer-hours-col" aria-label="Opening hours">
            <div className="footer-nav-title">Opening Hours</div>
            <div className="footer-hours-row">
              <span>Mon - Sun</span>
              <span className="footer-hours-time">8:00 AM - 10:00 PM</span>
            </div>
            <div className="footer-hours-row" style={{ marginTop: '0.25rem' }}>
              <span>Walk-ins</span>
              <span className="footer-hours-time">Always Welcome</span>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {currentYear} <strong>Cheap &amp; Best</strong>. All rights reserved.
          </p>
          <p className="footer-powered">
            powered by <a href="https://genaitechnology.in/" target="_blank" rel="noopener noreferrer">Gen-AI Tech | IT Solutions Salem</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
