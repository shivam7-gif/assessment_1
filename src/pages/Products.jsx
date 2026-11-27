import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import mainData from '../data/main_data.json';
import './Products.css';

const CHIMNEY_PHOTOS = [
  'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d31ef?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=900&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80&auto=format&fit=crop'
];

const FILTERS = ['All', 'BLDC', 'Filterless', 'Pyramid', 'Curve'];

const GALLERY_ITEMS = CHIMNEY_PHOTOS.map((image, index) => {
  const product = mainData.products[index % mainData.products.length];
  return {
    ...product,
    key: `${product.id}-${index}`,
    resolvedImage: product.image || image
  };
});

function ProductImage({ src, alt, modelCode }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div className="product-card__fallback" aria-label={modelCode}>
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 3h6l1 6H8l1-6z" />
          <path d="M4 15h16l-2-6H6l-2 6z" />
          <path d="M4 15v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2" />
        </svg>
        <span>{modelCode}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

function Products() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProducts = GALLERY_ITEMS.filter(product => {
    if (activeFilter === 'All') return true;
    const haystack = `${product.name} ${product.specifications?.filterType || ''}`.toLowerCase();
    return haystack.includes(activeFilter.toLowerCase());
  });

  return (
    <div className="products-page">
      <header className="navbar-main">
        <Navbar />
      </header>

      <main className="products-main">
        <div className="products-filters" role="group" aria-label="Filter chimneys">
          {FILTERS.map(filter => (
            <button
              key={filter}
              type="button"
              className={`products-filter-pill${activeFilter === filter ? ' is-active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <section className="products-grid" aria-label="ASVA Kitchen Chimneys">
          {filteredProducts.map(product => (
            <Link key={product.key} to={`/products/${product.id}`} className="product-card">
              <div className="product-card__media">
                <ProductImage
                  src={product.resolvedImage}
                  alt={`${product.name} (${product.modelCode}) kitchen chimney`}
                  modelCode={product.modelCode}
                />
              </div>
              <div className="product-card__info">
                <span className="product-card__code">{product.modelCode}</span>
                <h2 className="product-card__name">{product.name}</h2>
                <p className="product-card__desc">{product.description}</p>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}

export default Products;
