import {
  Scissors, Wand2, Zap, Droplets, Hand,
  Sparkles, Footprints, HandMetal, ArrowRight, Phone,
} from 'lucide-react';
import { BUSINESS } from '../data';

// Service images (AI-generated, cinematic style)
import imgHaircut  from '../assets/svc_haircut.png';
import imgBeard    from '../assets/svc_beard.png';
import imgShave    from '../assets/svc_shave.png';
import imgHairSpa  from '../assets/svc_hairspa.png';
import imgMassage  from '../assets/svc_massage.png';
import imgFacial   from '../assets/svc_facial.png';
import imgPedicure from '../assets/svc_pedicure.png';
import imgManicure from '../assets/svc_manicure.png';

import './Services.css';

const SERVICES = [
  {
    cls: 'sc-1',
    num: '01',
    icon: Scissors,
    tag: 'Most Popular',
    name: 'Haircut',
    desc: 'Classic cuts, modern fades & skin tapers crafted precisely to your face shape and style preference.',
    img: imgHaircut,
    alt: 'Professional haircut at PERFECT Salon',
  },
  {
    cls: 'sc-2',
    num: '02',
    icon: Wand2,
    name: 'Beard Trim & Styling',
    desc: 'Define, shape and sculpt your beard for a sharp, polished look.',
    img: imgBeard,
    alt: 'Beard trim and styling service',
  },
  {
    cls: 'sc-3',
    num: '03',
    icon: Zap,
    name: 'Clean Shave',
    desc: 'Smooth close shave with hot towel prep for ultimate comfort.',
    img: imgShave,
    alt: 'Classic clean shave with straight razor',
  },
  {
    cls: 'sc-4',
    num: '04',
    icon: Droplets,
    name: 'Hair Spa',
    desc: 'Deep conditioning treatment that restores shine and reduces hair fall.',
    img: imgHairSpa,
    alt: 'Hair spa deep conditioning treatment',
  },
  {
    cls: 'sc-5',
    num: '05',
    icon: Hand,
    name: 'Head Massage',
    desc: 'Relaxing scalp massage to relieve stress, improve circulation and soothe tension.',
    img: imgMassage,
    alt: 'Relaxing head massage at the salon',
  },
  {
    cls: 'sc-6',
    num: '06',
    icon: Sparkles,
    name: 'Facial',
    desc: 'Cleanse, exfoliate & hydrate for refreshed, healthy-looking skin.',
    img: imgFacial,
    alt: "Men's facial treatment",
  },
  {
    cls: 'sc-7',
    num: '07',
    icon: Footprints,
    name: 'Pedicure',
    desc: 'Foot soak, scrub and nail care for clean, well-groomed feet.',
    img: imgPedicure,
    alt: "Men's pedicure foot care service",
  },
  {
    cls: 'sc-8',
    num: '08',
    icon: HandMetal,
    name: 'Manicure',
    desc: 'Hand care, nail shaping and buffing for neat, presentable hands every detail matters.',
    img: imgManicure,
    alt: "Men's manicure hand care service",
  },
];

export default function Services() {
  return (
    <section id="services" className="services section" aria-labelledby="services-heading">
      <div className="container">
        {/* Header */}
        <header className="services-header">
          <span className="section-label">What We Offer</span>
          <h2 id="services-heading" className="section-title">
            Our Services
          </h2>
          <div className="accent-line" />
          <p className="section-subtitle">
            Eight ways to look and feel your best all under one roof at unbeatable prices in Salem.
          </p>
        </header>

        {/* Bento grid */}
        <div className="services-bento" role="list" aria-label="Services offered">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <article
                key={svc.cls}
                className={`service-card-new ${svc.cls}`}
                role="listitem"
                aria-label={`Service: ${svc.name}`}
              >
                {/* Gold top stripe (appears on hover) */}
                <div className="sc-stripe" aria-hidden="true" />

                {/* Background image */}
                <div className="sc-img">
                  <img src={svc.img} alt={svc.alt} loading="lazy" />
                </div>

                {/* Gradient overlay */}
                <div className="sc-overlay" aria-hidden="true" />

                {/* Icon badge top right */}
                <div className="sc-icon-badge" aria-hidden="true">
                  <Icon size={18} />
                </div>

                {/* Text content */}
                <div className="sc-content">
                  {svc.tag && (
                    <span className="sc-tag" aria-label="Most popular service">
                      ★ {svc.tag}
                    </span>
                  )}
                  <span className="sc-number">{svc.num}</span>
                  <h3 className="sc-name">{svc.name}</h3>
                  <p className="sc-desc">{svc.desc}</p>
                  <a
                    href={`tel:${BUSINESS.phoneRaw}`}
                    className="sc-cta"
                    aria-label={`Call to book ${svc.name}`}
                  >
                    Book Now
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
