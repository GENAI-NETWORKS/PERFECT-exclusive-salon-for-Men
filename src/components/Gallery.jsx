import './Gallery.css';

// All 9 gallery images real salon photos
import img1  from '../assets/image copy.png';       // 1. Salon interior (main shot)
import img2  from '../assets/image copy 3.png';     // 2. Wall artwork
import img3  from '../assets/image.png';            // 3. Storefront
import img4  from '../assets/image copy 5.png';     // 4. Hair spa / wash area
import img5  from '../assets/image copy 2.png';     // 5. Product shelf
import img6  from '../assets/image copy 7.png';     // 6. Reception desk
import img7  from '../assets/image copy 4.png';     // 7. VIP pedicure room
import img8  from '../assets/image copy 10.png';    // 8. India wall mural
import img9  from '../assets/image copy 6.png';     // 9. Waiting area

const CELLS = [
  { src: img1, label: 'Salon Interior',       cls: 'gm-1' },
  { src: img2, label: 'Style Wall',           cls: 'gm-2' },
  { src: img3, label: 'Storefront',           cls: 'gm-3' },
  { src: img4, label: 'Hair Spa Station',     cls: 'gm-4' },
  { src: img5, label: 'Product Shelf',        cls: 'gm-5' },
  { src: img6, label: 'Reception',            cls: 'gm-6' },
  { src: img7, label: 'VIP Room',             cls: 'gm-7' },
  { src: img8, label: 'India Mural Wall',     cls: 'gm-8' },
  { src: img9, label: 'Waiting Lounge',       cls: 'gm-9' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery section section-alt" aria-labelledby="gallery-heading">
      <div className="container">
        <header className="gallery-header">
          <span className="section-label">Gallery</span>
          <h2 id="gallery-heading" className="section-title">
            Inside the Salon
          </h2>
          <div className="accent-line" />
          <p className="section-subtitle">
            A glimpse into our modern, hygienic space from the storefront to the VIP room.
          </p>
        </header>

        {/* Magazine-style mosaic grid */}
        <div className="gallery-mosaic" role="list" aria-label="Salon photo gallery">
          {CELLS.map(({ src, label, cls }) => (
            <div
              key={cls}
              className={`gallery-cell ${cls}`}
              role="listitem"
              aria-label={label}
            >
              <img
                src={src}
                alt={`${label} PERFECT Exclusive Salon for Mens, Salem`}
                loading="lazy"
              />
              <div className="gallery-cell-overlay">
                <span className="gallery-cell-label">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
