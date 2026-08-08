import { Star, Quote, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import './Testimonials.css';

function StarRow({ count }) {
  return (
    <div className="review-stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < count ? 'currentColor' : 'none'}
          color="var(--clr-accent)"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="testimonials section" aria-labelledby="reviews-heading">
      <div className="container">
        <header className="testimonials-header">
          <span className="section-label">Customer Reviews</span>
          <h2 id="reviews-heading" className="section-title">
            What Our Clients Say
          </h2>
          <div className="accent-line" />
          <p className="section-subtitle">
            Rated <strong style={{ color: 'var(--clr-accent)' }}>4.6 ★</strong> on Google real words from
            real customers in Salem.
          </p>
        </header>

        {/* Scroll marquee (All devices) */}
        <div className="testimonials-track-wrapper">
          <div className="reviews-grid" role="list" aria-label="Customer testimonials">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((review, index) => {
              const isDuplicate = index >= TESTIMONIALS.length;
              const initials = review.name.split(' ').map((n) => n[0]).join('').slice(0, 2);
              return (
                <article
                  key={`${review.id}-${index}`}
                  className={`review-card ${isDuplicate ? 'duplicate-review' : ''}`}
                  role="listitem"
                  aria-label={`Review by ${review.name}`}
                >
                  {/* Decorative quote icon */}
                  <Quote size={28} className="quote-icon" aria-hidden="true" />

                  {/* Star rating */}
                  <StarRow count={review.stars} />

                  {/* Review text */}
                  <p className="review-text">"{review.text}"</p>

                  {/* Reviewer identity */}
                  <div className="reviewer-row">
                    <div className="reviewer-avatar" aria-hidden="true">{initials}</div>
                    <div>
                      <div className="reviewer-name">{review.name}</div>
                      <div className="reviewer-label">Google Review</div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile scroll hint */}
        <p className="reviews-scroll-hint" aria-hidden="true">
          Swipe to see more <ChevronRight size={14} />
        </p>
      </div>
    </section>
  );
}
