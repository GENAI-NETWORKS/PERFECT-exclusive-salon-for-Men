import { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Calendar } from 'lucide-react';
import { BUSINESS, SERVICES } from '../data';
import './Location.css';

export default function Location() {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const [formData, setFormData] = useState({ name: '', phone: '', service: SERVICES[0].name, date: '' });

  const handleBook = (e) => {
    e.preventDefault();
    const text = `New Appointment Request%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Service:* ${formData.service}%0A*Date:* ${formData.date}`;
    window.open(`https://wa.me/${BUSINESS.phoneRaw.replace('+', '')}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="location section section-alt" aria-labelledby="location-heading">
      <div className="container">
        <header className="location-header">
          <span className="section-label">Find Us &amp; Book</span>
          <h2 id="location-heading" className="section-title">
            Location &amp; Booking
          </h2>
          <p className="section-subtitle">
            Walk in anytime or book an appointment below. We're open daily till 10 PM.
          </p>
        </header>

        <div className="location-inner">

          {/* ── LEFT: Booking Form ── */}
          <div className="location-form-col">
            <form className="booking-form" onSubmit={handleBook} id="booking-form">
              <h3 className="booking-title">
                <Calendar size={20} style={{ display: 'inline', marginRight: 8, color: 'var(--clr-accent)' }} />
                Book an Appointment
              </h3>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. Arjun Kumar"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Service</label>
                  <select
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Date</label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="booking-submit-btn">
                <Calendar size={18} />
                Book Now
              </button>
              <p className="booking-note">
                Your details will be sent to us via WhatsApp instantly.
              </p>
            </form>
          </div>

          {/* ── RIGHT: Contact Info + Map ── */}
          <div className="location-details-col">
            {/* Contact rows */}
            <div className="contact-details-grid">
              <div className="contact-row">
                <div className="contact-icon" aria-hidden="true"><MapPin size={20} /></div>
                <div>
                  <div className="contact-label">Address</div>
                  <div className="contact-value">
                    77, Rajaji Road, West,<br />
                    Seerangapalayam, Salem,<br />
                    Tamil Nadu 636007
                  </div>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-icon" aria-hidden="true"><Phone size={20} /></div>
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">
                    <a href={`tel:${BUSINESS.phoneRaw}`} aria-label={`Call ${BUSINESS.phone}`}>
                      {BUSINESS.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-icon" aria-hidden="true"><Clock size={20} /></div>
                <div>
                  <div className="contact-label">Opening Hours</div>
                  <div className="contact-value">
                    <div className="hours-grid">
                      <span className="hours-day">Mon – Sun</span>
                      <span className="hours-time">8:00 AM – 10:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="location-divider" />

            {/* Get Directions */}
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="directions-btn"
              aria-label="Open Google Maps for directions to PERFECT exclusive salon for men"
            >
              <Navigation size={18} />
              Get Directions
            </a>

            {/* Map embed */}
            <div className="map-wrap" aria-label="Google Maps showing salon location">
              <iframe
                title="PERFECT exclusive salon for men Google Maps"
                src={BUSINESS.mapsEmbedSrc}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Map of PERFECT exclusive salon for men location at 77 Rajaji Road, Salem"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
