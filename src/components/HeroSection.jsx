import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import FlexCarousel from './FlexCarousel';
import WhyAsva from './WhyAsva';
import CustomChimneysHero from './CustomChimneysHero';
import mainData from '../data/main_data.json';

const CHIMNEY_PHOTOS = [
  'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1000&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&q=80&auto=format&fit=crop'
];

const chimneyShowcase = CHIMNEY_PHOTOS.map((src, index) => {
  const product = mainData.products[index % mainData.products.length];
  return {
    src,
    alt: `${product.name} (${product.modelCode}) kitchen chimney`,
    title: product.name,
    subtitle: `${product.specifications.suctionCapacity} • ${product.specifications.filterType}`
  };
});

const FAN_CARDS = [
  { product: mainData.products[1], image: CHIMNEY_PHOTOS[1], tilt: -6, scale: 0.9, z: 1 },
  { product: mainData.products[0], image: CHIMNEY_PHOTOS[0], tilt: -3.5, scale: 0.95, z: 2 },
  { product: mainData.products[2], image: CHIMNEY_PHOTOS[2], tilt: 0, scale: 1, z: 3 },
  { product: mainData.products[0], image: CHIMNEY_PHOTOS[3], tilt: 3.5, scale: 0.95, z: 2 },
  { product: mainData.products[1], image: CHIMNEY_PHOTOS[4], tilt: 6, scale: 0.9, z: 1 }
];

function RangeImage({ src, alt, modelCode }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div className="range-image-fallback" aria-label={modelCode}>
        <span>{modelCode}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

function HeroSection() {
  const [hoveredFanIndex, setHoveredFanIndex] = useState(null);
  const [fanVisible, setFanVisible] = useState(false);
  const [gridVisible, setGridVisible] = useState(false);
  const fanRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const observe = (el, onEnter) => {
      if (!el) return () => {};
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            onEnter();
            observer.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    };

    const cleanupFan = observe(fanRef.current, () => setFanVisible(true));
    const cleanupGrid = observe(gridRef.current, () => setGridVisible(true));
    return () => {
      cleanupFan();
      cleanupGrid();
    };
  }, []);

  const activeFanCard = FAN_CARDS[hoveredFanIndex ?? 2];

  return (
    <div className="asva-home-sections">
      <section className="asva-hero" aria-label="ASVA INDIA LLP Featured Chimneys">
        <div className="asva-hero__top-left">ASVA INDIA LLP</div>

        <div className="asva-hero__center-copy">
          <h1 className="asva-hero__title">Silent Power for Modern Kitchens</h1>
          <p className="asva-hero__subtitle">High-suction, filterless &amp; BLDC kitchen chimneys.</p>
        </div>

        <div className="asva-hero__carousel">
          <FlexCarousel
            items={chimneyShowcase}
            preset="liquid"
            intro="rise"
            cardHeight={0.62}
            gap={18}
            radius={14}
            squeeze={0.2}
            focusOnClick
            captions
            captureWheel={false}
          />
        </div>
      </section>

      <WhyAsva />

      <section className="asva-range" aria-label="Our Chimney Range">
        <div className="asva-range__header">
          <h2 className="asva-range__title">Our Chimney Range</h2>
          <p className="asva-range__subtitle">Silent, high-suction kitchen chimneys for Indian kitchens.</p>
        </div>

        <div
          ref={fanRef}
          className={`asva-range__fan-wrap${fanVisible ? ' is-visible' : ''}`}
        >
          <div className="asva-range__fan">
            {FAN_CARDS.map((card, index) => {
              const isHovered = hoveredFanIndex === index;
              return (
                <Link key={`${card.product.id}-${index}`} to={`/products/${card.product.id}`} className={`asva-fan-card${isHovered ? ' is-hovered' : ''}`}
                  style={{
                    '--fan-rotate': `${card.tilt}deg`,
                    '--fan-scale': card.scale,
                    zIndex: isHovered ? 10 : card.z
                  }}
                  onMouseEnter={() => setHoveredFanIndex(index)}
                  onMouseLeave={() => setHoveredFanIndex(null)}
                  onFocus={() => setHoveredFanIndex(index)}
                  onBlur={() => setHoveredFanIndex(null)}
                >
                  <RangeImage
                    src={card.image}
                    alt={`${card.product.name} (${card.product.modelCode}) kitchen chimney`}
                    modelCode={card.product.modelCode}
                  />
                </Link>
              );
            })}
          </div>

          <div className="asva-range__active-meta" aria-live="polite">
            <span className="asva-range__active-name">{activeFanCard.product.name}</span>
            <span className="asva-range__active-code">{activeFanCard.product.modelCode}</span>
          </div>
        </div>

        <div
          ref={gridRef}
          className={`asva-range__grid${gridVisible ? ' is-visible' : ''}`}
        >
          {mainData.products.map((product, index) => (
            <article key={product.id} className="asva-range-card">
              <div className="asva-range-card__media">
                <RangeImage
                  src={CHIMNEY_PHOTOS[index]}
                  alt={`${product.name} (${product.modelCode}) kitchen chimney`}
                  modelCode={product.modelCode}
                />
              </div>
              <div className="asva-range-card__body">
                <span className="asva-range-card__code">{product.modelCode}</span>
                <h3 className="asva-range-card__title">{product.name}</h3>
                <p className="asva-range-card__desc">{product.description}</p>
                <Link to={`/products/${product.id}`} className="asva-range-card__link">
                  View details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CustomChimneysHero />
    </div>
  );
}

export default HeroSection;
