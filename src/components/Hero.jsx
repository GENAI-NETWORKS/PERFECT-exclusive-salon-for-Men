import { MapPin, Star, Calendar } from 'lucide-react';
import { BUSINESS } from '../data';

// Hero background video
import heroVideo from '../assets/hero.mp4';

// Strip images interior shots for the scrolling panel
import strip1 from '../assets/image copy.png';
import strip2 from '../assets/image copy 3.png';
import strip3 from '../assets/image copy 5.png';
import strip4 from '../assets/image copy 7.png';
import strip5 from '../assets/image copy 9.png';

import './Hero.css';

const STRIP_IMAGES = [strip1, strip2, strip3, strip4, strip5];

function StarRating({ count = 5, filled = 5, size = 16 }) {
  return (
    <div className="hero-rating-stars" aria-label={`${filled} out of 5 stars`}>
      {Array.from({ length: count }, (_, i) => (
        <Star
          key={i}
          size={size}
          fill={i < Math.round(filled) ? 'currentColor' : 'none'}
          color="var(--clr-accent)"
        />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Hero section">

      {/* ── Full-screen background video ── */}
      <div className="hero-bg-video" aria-hidden="true">
        <video
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          className="hero-video-element"
        />
        <div className="hero-video-overlay" />
      </div>

      {/* ── Scrolling image strip (Desktop: Vertical Right | Mobile: Horizontal Bottom) ── */}
      <div className="hero-gallery-strip" aria-hidden="true">
        <div className="hero-strip-fade-top" />
        {/* Doubled list for seamless infinite scroll */}
        <div className="hero-strip-track">
          {[...STRIP_IMAGES, ...STRIP_IMAGES, ...STRIP_IMAGES].map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              className="hero-strip-img"
              loading="lazy"
            />
          ))}
        </div>
        <div className="hero-strip-fade-bottom" />
      </div>

      {/* ── Text content ── */}
      <div className="container">
        <div className="hero-content">
          {/* Eyebrow pill */}
          <div className="hero-eyebrow">
            <Star size={14} fill="currentColor" />
            Men's Grooming · Salem, Tamil Nadu
          </div>

          {/* Main heading */}
          <h1 className="hero-title">
            <span className="hero-title-accent">Cheap &amp; Best</span>
          </h1>
          <p className="hero-tagline">Affordable Men's Salon</p>
          <div className="hero-perfect-badge">
            <span className="hero-perfect-text">PERFECT Exclusive salon for Mens</span>
          </div>

          <p className="hero-subtitle">
            Budget-friendly haircuts, beard styling & premium grooming in{' '}
            <strong style={{ color: '#fff' }}>Seerangapalayam, Salem</strong>.
          </p>

          {/* Rating badge removed */}

          {/* CTA buttons */}
          <div className="hero-actions">
            <a
              href="#contact"
              className="btn btn-primary"
              aria-label="Scroll to book an appointment"
              id="hero-book-btn"
            >
              <Calendar size={18} />
              Book Appointment
            </a>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              aria-label="Open Google Maps for directions"
              id="hero-directions-btn"
              style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)' }}
            >
              <MapPin size={18} />
              Get Directions
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator removed */}
    </section>
  );
}
