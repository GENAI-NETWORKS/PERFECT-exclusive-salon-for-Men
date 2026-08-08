import { Phone } from 'lucide-react';
import { BUSINESS } from '../data';
import './FloatingCTA.css';

export default function FloatingCTA() {
  return (
    <a
      href={`tel:${BUSINESS.phoneRaw}`}
      className="floating-cta"
      id="mobile-floating-call-btn"
      aria-label={`Call us now at ${BUSINESS.phone}`}
    >
      <div className="floating-cta-icon">
        <Phone size={22} />
      </div>
      <span className="floating-cta-label">Call Now</span>
    </a>
  );
}
