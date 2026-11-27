import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import mainData from '../data/main_data.json';
import './ProductDetail.css';

// TODO: Replace with official ASVA INDIA LLP WhatsApp business number (country code + number, no +)
const WHATSAPP_NUMBER = '919999999999';

const PRODUCT_GALLERIES = {
  'asva-crv-02': [
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1000&q=80&auto=format&fit=crop'
  ],
  'asva-pyr-01': [
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d31ef?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1000&q=80&auto=format&fit=crop'
  ],
  'asva-bldc-crv1': [
    'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1000&q=80&auto=format&fit=crop'
  ],
  'asva-isl-01': [
    'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&q=80&auto=format&fit=crop'
  ],
  'asva-slt-01': [
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1000&q=80&auto=format&fit=crop'
  ],
  'asva-bldc-pyr2': [
    'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1000&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&q=80&auto=format&fit=crop'
  ]
};

function SafeImage({ src, alt, modelCode, loading, className = '' }) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  if (failed) {
    return (
      <div className="pdp-image-fallback" aria-label={modelCode}>
        <span>{modelCode}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} loading={loading} className={className} onError={() => setFailed(true)} />;
}

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, openCart } = useCart();

  const product = mainData.products.find(item => item.id === id);
  const relatedProducts = mainData.products.filter(item => item.id !== id).slice(0, 3);
  const images = product ? (product.images?.length ? product.images : PRODUCT_GALLERIES[product.id] || []) : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const actionsRef = useRef(null);
  const mobileTrackRef = useRef(null);

  useEffect(() => {
    setActiveIndex(0);
    setSelectedSizeIndex(0);
    setQty(1);
    setLightboxOpen(false);
  }, [id]);

  useEffect(() => {
    if (!images.length) return undefined;
    const onKeyDown = e => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex(prev => (prev + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex(prev => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [images.length, lightboxOpen]);

  useEffect(() => {
    const el = actionsRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [product]);

  if (!product) {
    return (
      <div className="pdp-page">
        <header className="navbar-main">
          <Navbar />
        </header>
        <main className="pdp-not-found">
          <h1>Product not found</h1>
          <Link to="/products">Back to Products</Link>
        </main>
      </div>
    );
  }

  const pricingList = Array.isArray(product.pricing) ? product.pricing : [];
  const activeTier = pricingList[selectedSizeIndex] || pricingList[0] || null;
  const unitPrice = activeTier?.price;
  const currencySymbol = mainData.metadata?.currencySymbol || '$';

  const specRows = [
    product.specifications?.suctionCapacity && ['Suction Capacity', product.specifications.suctionCapacity],
    product.specifications?.motorPower && ['Motor Power', product.specifications.motorPower],
    product.specifications?.noiseLevel && ['Noise Level', product.specifications.noiseLevel],
    product.specifications?.controlType && ['Control Type', product.specifications.controlType],
    product.specifications?.filterType && ['Filter Type', product.specifications.filterType],
    product.specifications?.construction?.length && ['Construction', product.specifications.construction.join(', ')],
    product.specifications?.availableSizes?.length && ['Available Sizes', product.specifications.availableSizes.join(', ')]
  ].filter(Boolean);

  const whatsappText = encodeURIComponent(`Hello ASVA INDIA LLP, I would like to enquire about ${product.name} (${product.modelCode}).`);
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;

  const cartPayload = {
    id: activeTier ? `${product.id}-${activeTier.size}` : product.id,
    name: activeTier ? `${product.name} (${activeTier.size})` : product.name,
    modelCode: product.modelCode,
    image: images[0] || null,
    price: typeof unitPrice === 'number' ? unitPrice : null
  };

  const handleAddToCart = () => {
    addItem(cartPayload, qty);
    openCart();
  };

  const handleBuyNow = () => {
    addItem(cartPayload, qty);
    navigate('/checkout');
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track || !track.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setActiveIndex(Math.min(Math.max(index, 0), images.length - 1));
  };

  return (
    <div className="pdp-page">
      <header className="navbar-main">
        <Navbar />
      </header>

      <main className="pdp-main">
        <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
          <Link to="/products">Products</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="pdp-top">
          <div className="pdp-gallery">
            <button
              type="button"
              className="pdp-main-image"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Zoom ${product.name}`}
            >
              <SafeImage
                key={images[activeIndex]}
                src={images[activeIndex]}
                alt={`${product.name} (${product.modelCode}) view ${activeIndex + 1}`}
                modelCode={product.modelCode}
                className="pdp-main-image__img"
              />
            </button>

            {images.length > 1 && (
              <div className="pdp-thumbs" role="group" aria-label="Product thumbnails">
                {images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    className={`pdp-thumb${activeIndex === index ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View image ${index + 1}`}
                  >
                    <SafeImage
                      src={src}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      modelCode={product.modelCode}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="pdp-mobile-gallery">
              <div ref={mobileTrackRef} className="pdp-mobile-track" onScroll={handleMobileScroll}>
                {images.map((src, index) => (
                  <div key={src} className="pdp-mobile-slide">
                    <SafeImage
                      src={src}
                      alt={`${product.name} (${product.modelCode}) view ${index + 1}`}
                      modelCode={product.modelCode}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
              {images.length > 1 && (
                <div className="pdp-mobile-dots" aria-hidden="true">
                  {images.map((_, index) => (
                    <span key={index} className={`pdp-mobile-dot${activeIndex === index ? ' is-active' : ''}`} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="pdp-info">
            <span className="pdp-code">{product.modelCode}</span>
            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-short-desc">{product.description}</p>

            <div className="pdp-price-block">
              {typeof unitPrice === 'number' ? (
                <span className="pdp-price">
                  {currencySymbol}
                  {unitPrice}
                </span>
              ) : (
                <span className="pdp-price-request">Price on request</span>
              )}
            </div>

            {pricingList.length > 0 && (
              <div className="pdp-sizes" role="group" aria-label="Select size">
                {pricingList.map((tier, index) => (
                  <button
                    key={tier.size}
                    type="button"
                    className={`pdp-size-pill${selectedSizeIndex === index ? ' is-active' : ''}`}
                    onClick={() => setSelectedSizeIndex(index)}
                  >
                    {tier.size}
                  </button>
                ))}
              </div>
            )}

            <div className="pdp-qty-row">
              <div className="pdp-qty" role="group" aria-label="Quantity">
                <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  -
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty(q => Math.min(10, q + 1))} aria-label="Increase quantity">
                  +
                </button>
              </div>
            </div>

            <div ref={actionsRef} className="pdp-actions">
              <button type="button" className="pdp-btn pdp-btn--solid" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button type="button" className="pdp-btn pdp-btn--outline" onClick={handleBuyNow}>
                Buy Now
              </button>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="pdp-whatsapp">
                Enquire on WhatsApp
              </a>
            </div>

            {product.category && (
              <div className="pdp-facts">
                <span>Category: {product.category}</span>
              </div>
            )}
          </div>
        </div>

        {specRows.length > 0 && (
          <section className="pdp-section" aria-label="Specifications">
            <h2>Specifications</h2>
            <dl className="pdp-specs-table">
              {specRows.map(([label, value]) => (
                <div key={label} className="pdp-specs-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="pdp-section" aria-label="Description">
          <h2>Description</h2>
          <p className="pdp-full-desc">{product.description}</p>
        </section>

        {product.features?.length > 0 && (
          <section className="pdp-section" aria-label="Key features">
            <h2>Key features</h2>
            <ul className="pdp-features">
              {product.features.map(feature => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        )}

        {relatedProducts.length > 0 && (
          <section className="pdp-section" aria-label="You may also like">
            <h2>You may also like</h2>
            <div className="pdp-related-grid">
              {relatedProducts.map(item => (
                <Link key={item.id} to={`/products/${item.id}`} className="pdp-related-card">
                  <div className="pdp-related-card__media">
                    <SafeImage
                      src={item.image || PRODUCT_GALLERIES[item.id]?.[0]}
                      alt={`${item.name} (${item.modelCode})`}
                      modelCode={item.modelCode}
                      loading="lazy"
                    />
                  </div>
                  <div className="pdp-related-card__info">
                    <span className="pdp-code">{item.modelCode}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      {showStickyBar && (
        <div className="pdp-mobile-sticky">
          <span className="pdp-mobile-sticky__price">
            {typeof unitPrice === 'number' ? `${currencySymbol}${unitPrice}` : 'Price on request'}
          </span>
          <button type="button" className="pdp-btn pdp-btn--solid" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      )}

      {lightboxOpen && (
        <div className="pdp-lightbox" onClick={() => setLightboxOpen(false)} role="dialog" aria-modal="true">
          <div className="pdp-lightbox__inner" onClick={e => e.stopPropagation()}>
            <SafeImage
              src={images[activeIndex]}
              alt={`${product.name} enlarged view`}
              modelCode={product.modelCode}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetail;

