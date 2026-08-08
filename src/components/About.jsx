import { Star, Users, Clock, DoorOpen } from 'lucide-react';
import { STATS } from '../data';

// About section image collage
import interiorImg from '../assets/image copy.png';       // salon interior
import vipRoomImg  from '../assets/image copy 4.png';    // VIP/pedicure room
import wallArtImg  from '../assets/image copy 3.png';    // artwork wall

import './About.css';

const ICON_MAP = { Star, Users, Clock, DoorOpen };

const STAFF = ['Sekar', 'Ajith', 'Afzal', 'Manoj', 'Madesh', 'Suheil', 'Sudhakar'];

export default function About() {
  return (
    <section id="about" className="about section section-alt" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-inner">

          {/* ── Text block ── */}
          <div className="about-text-block">
            <span className="section-label">About Us</span>
            <h2 id="about-heading" className="section-title">
              Your Neighborhood<br />Grooming Destination
            </h2>
            <div className="accent-line" />

            <p className="about-body">
              <strong>PERFECT exclusive salon for men</strong> is Salem's most trusted premium
              grooming salon, located in the heart of{' '}
              <strong>Seerangapalayam</strong>. We believe every man deserves a sharp look
              without breaking the bank honest pricing, no gimmicks, just great cuts and
              friendly service every single day.
            </p>
            <p className="about-body" style={{ marginBottom: 'var(--sp-xl)' }}>
              Our experienced team of stylists is walk-in ready from morning to 10 PM,
              seven days a week. Whether it's a quick trim or a full grooming session,
              we've got you covered.
            </p>

            {/* Staff chips removed */}

            {/* Stat cards removed */}
          </div>

          {/* ── Image collage ── */}
          <div className="about-image-collage" aria-label="Photos of the salon interior">
            {/* Main large image */}
            <div className="collage-main">
              <img src={interiorImg} alt="PERFECT exclusive salon for men interior with styling chairs" loading="lazy" />
            </div>

            {/* Bottom-right secondary image */}
            <div className="collage-secondary">
              <img src={vipRoomImg} alt="VIP pedicure room at PERFECT exclusive salon for men" loading="lazy" />
            </div>

            {/* Left accent image */}
            <div className="collage-accent">
              <img src={wallArtImg} alt="Artistic wall display in the salon" loading="lazy" />
            </div>

            {/* Rating badge overlay removed */}
          </div>

        </div>
      </div>
    </section>
  );
}
