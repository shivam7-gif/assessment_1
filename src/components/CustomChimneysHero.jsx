import { Link } from 'react-router-dom';
import TiltedCard, { TiltedCardLayer } from './TiltedCard';
import './CustomChimneysHero.css';

const SHOWCASE_CARDS = [
  {
    title: 'Standard Chimneys',
    subtitle: '60 / 75 / 90 cm',
    caption: 'Tap to flip',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=900&q=80&auto=format&fit=crop',
    backTitle: 'Standard Kitchen Chimneys',
    backText: 'Filterless and dual-baffle wall hoods with 1400–1800 m³/h suction for everyday Indian cooking.',
    ctaLabel: 'Explore Chimneys',
    ctaTo: '/products'
  },
  {
    title: 'Customized Chimneys',
    subtitle: 'Tailored to your kitchen',
    caption: 'Tap to flip',
    image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=900&q=80&auto=format&fit=crop',
    backTitle: 'Custom Kitchen Solutions',
    backText: 'Custom ducting, island ceiling hoods, and size-matched finishes built for modular kitchen layouts.',
    ctaLabel: 'Request Custom Quote',
    ctaTo: '/contact'
  },
  {
    title: 'BLDC Metal Series',
    subtitle: 'Metal blower & housing',
    caption: 'Tap to flip',
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=900&q=80&auto=format&fit=crop',
    backTitle: 'BLDC Curve & Pyramid',
    backText: 'Brushless DC motor technology delivering up to 1800 m³/h suction with low power draw.',
    ctaLabel: 'View BLDC Models',
    ctaTo: '/products/asva-bldc-crv1'
  },
  {
    title: 'Island & Slant Hoods',
    subtitle: '360° & angled glass',
    caption: 'Tap to flip',
    image: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=900&q=80&auto=format&fit=crop',
    backTitle: 'Architectural Hoods',
    backText: 'Ceiling-mounted island hoods and slanted glass chimneys with touch and motion sensor control.',
    ctaLabel: 'View Island Hood',
    ctaTo: '/products/asva-isl-01'
  }
];

function CustomChimneysHero() {
  return (
    <section className="custom-chimneys-hero" aria-label="Chimneys and Customized Chimneys">
      <div className="custom-chimneys-hero__header">
        <span className="custom-chimneys-hero__label">CHIMNEYS &amp; CUSTOMIZED CHIMNEYS</span>
        <h2 className="custom-chimneys-hero__title">Standard &amp; Custom-Built Kitchen Chimneys</h2>
        <p className="custom-chimneys-hero__subtitle">
          Hover or tap any card to explore our standard range and customized chimney builds.
        </p>
      </div>

      <div className="custom-chimneys-hero__grid">
        {SHOWCASE_CARDS.map((card, index) => (
          <div key={card.title} className="custom-chimneys-hero__item">
            <TiltedCard
              imageSrc={card.image}
              altText={card.title}
              captionText={card.caption}
              containerHeight="340px"
              containerWidth="100%"
              imageHeight="340px"
              imageWidth="100%"
              rotateAmplitude={12}
              scaleOnHover={1.04}
              glare={0.4}
              shadow={0.45}
              radius={24}
              introDelay={index * 70}
              backContent={
                <div className="custom-chimneys-back">
                  <h3>{card.backTitle}</h3>
                  <p>{card.backText}</p>
                  <Link
                    to={card.ctaTo}
                    className="custom-chimneys-back__link"
                    onClick={e => e.stopPropagation()}
                  >
                    {card.ctaLabel}
                  </Link>
                </div>
              }
            >
              <TiltedCardLayer depth={30}>
                <div className="custom-chimneys-front-overlay">
                  <span>{card.subtitle}</span>
                  <h3>{card.title}</h3>
                </div>
              </TiltedCardLayer>
            </TiltedCard>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CustomChimneysHero;

