import { useState } from 'react';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import './WhyAsva.css';

// TODO: Replace with studio product photography of ASVA kitchen chimneys when available.
const CARDS = [
  {
    label: 'SILENT',
    figure: '< 54 dB',
    description: 'Low-noise operation across daily cooking.',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=900&q=80&auto=format&fit=crop',
    alt: 'ASVA kitchen chimney operating quietly over a cooktop'
  },
  {
    label: 'HIGH SUCTION',
    figure: '1400-1800 m3/h',
    description: 'Strong airflow to clear heavy smoke and oil.',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d31ef?w=900&q=80&auto=format&fit=crop',
    alt: 'High-suction ASVA kitchen chimney above a modular stove'
  },
  {
    label: 'MOTOR',
    figure: 'BLDC motor',
    description: 'Brushless DC motor technology on select models.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&auto=format&fit=crop',
    alt: 'ASVA BLDC Curve 1 kitchen chimney'
  },
  {
    label: 'DURABILITY',
    figure: 'Metal construction',
    description: 'Metal blower and metal housing built for heat.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80&auto=format&fit=crop',
    alt: 'ASVA chimney with metal blower and metal housing'
  },
  {
    label: 'FITS YOUR KITCHEN',
    figure: '60 / 75 / 90 cm',
    description: 'Available in three standard widths for Indian hobs.',
    image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=900&q=80&auto=format&fit=crop',
    alt: 'ASVA chimney sizes for 60, 75, and 90 cm kitchens'
  }
];

function CardImage({ src, alt }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return <div className="why-asva__fallback" aria-hidden="true" />;
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

function WhyAsva() {
  return (
    <section className="why-asva" aria-label="Why ASVA">
      <div className="why-asva__header">
        <span className="why-asva__label">WHY ASVA</span>
        <h2 className="why-asva__title">Built for Indian kitchens</h2>
      </div>

      <ScrollStack
        useWindowScroll
        itemDistance={120}
        itemStackDistance={28}
        stackPosition="18%"
        itemScale={0.04}
        baseScale={0.88}
        dimAmount={0.12}
        holdDistance={150}
        blurAmount={0}
        tiltAmount={0}
        rotationAmount={0}
      >
        {CARDS.map(card => (
          <ScrollStackItem key={card.label} itemClassName="asva-card">
            <div className="asva-card__layout">
              <div className="asva-card__left">
                <span className="asva-card__label">{card.label}</span>
                <div className="asva-card__figure">{card.figure}</div>
                <p className="asva-card__desc">{card.description}</p>
              </div>
              <div className="asva-card__media">
                <CardImage src={card.image} alt={card.alt} />
              </div>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}

export default WhyAsva;

