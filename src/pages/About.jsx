import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import mainData from '../data/main_data.json';
import './About.css';

const STORY_IMAGE = 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1000&q=80&auto=format&fit=crop';

const PRINCIPLES = [
  {
    title: 'Silent Operation',
    text: 'Acoustic engineering keeps operating noise below 54 dB to 57 dB across daily cooking.'
  },
  {
    title: 'High Suction',
    text: 'Airflow capacities from 1400 m³/h to 1800 m³/h clear heavy smoke and grease rapidly.'
  },
  {
    title: 'Metal Construction',
    text: 'Metal blower and metal housing options built for heat resistance and long-term durability.'
  },
  {
    title: 'Built for Indian Cooking',
    text: 'Filterless motion-sensor and dual-baffle models sized in 60 cm, 75 cm, and 90 cm widths.'
  }
];

function FadeSection({ className = '', children, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`about-fade${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      {children}
    </section>
  );
}

function About() {
  const [imageFailed, setImageFailed] = useState(false);
  const { products, metadata } = mainData;

  return (
    <div className="about-page">
      <header className="navbar-main">
        <Navbar />
      </header>

      <main className="about-main">
        <FadeSection className="about-hero" aria-label="About ASVA INDIA LLP">
          <span className="about-label">ABOUT {metadata.brand} INDIA LLP</span>
          <h1 className="about-title">Engineered for Smoke-Free Indian Kitchens</h1>
          <p className="about-intro">
            ASVA INDIA LLP builds high-suction kitchen chimneys crafted for the heat, spice, and daily rhythm of
            Indian cooking—combining quiet acoustics with enduring metal construction.
          </p>
        </FadeSection>

        <FadeSection className="about-stats" aria-label="Key Specifications">
          <div className="about-stat">
            <span className="about-stat__value">1400–1800 m³/h</span>
            <span className="about-stat__label">High Suction Capacity</span>
          </div>
          <div className="about-stat">
            <span className="about-stat__value">&lt;54 dB</span>
            <span className="about-stat__label">Quiet Operation</span>
          </div>
          <div className="about-stat">
            <span className="about-stat__value">60 / 75 / 90 cm</span>
            <span className="about-stat__label">Modular Kitchen Fit</span>
          </div>
          <div className="about-stat">
            <span className="about-stat__value">{products.length} Core Models</span>
            <span className="about-stat__label">Filterless, Baffle &amp; BLDC</span>
          </div>
        </FadeSection>

        <FadeSection className="about-story" aria-label="Our Engineering">
          <div className="about-story__media">
            {imageFailed ? (
              <div className="about-story__fallback" aria-label="ASVA INDIA LLP" />
            ) : (
              <img
                src={STORY_IMAGE}
                alt="ASVA kitchen chimney installed in a modern kitchen"
                loading="lazy"
                onError={() => setImageFailed(true)}
              />
            )}
          </div>

          <div className="about-story__content">
            <span className="about-label">ENGINEERING &amp; DESIGN</span>
            <h2 className="about-story__heading">BLDC Efficiency &amp; Practical Filtration</h2>
            <p className="about-story__text">
              Our flagship ASVA BLDC Curve 1 pairs a 130W brushless DC motor with a metal blower and metal housing to
              deliver 1800 m³/h suction with low power draw.
            </p>
            <p className="about-story__text">
              Choose between filterless chimneys with motion sensor controls (ASVA Curve 2 &amp; ASVA BLDC Curve 1) or
              2-baffle-filter reliability (ASVA Pyramid 1), each available in 60 cm, 75 cm, and 90 cm widths.
            </p>
          </div>
        </FadeSection>

        <FadeSection className="about-principles" aria-label="Core Principles">
          {PRINCIPLES.map(item => (
            <div key={item.title} className="about-principle-row">
              <h3 className="about-principle-row__title">{item.title}</h3>
              <p className="about-principle-row__text">{item.text}</p>
            </div>
          ))}
        </FadeSection>

        <FadeSection className="about-cta" aria-label="Explore ASVA">
          <h2 className="about-cta__heading">Explore the ASVA Chimney Lineup</h2>
          <div className="about-cta__actions">
            <Link to="/products" className="about-btn about-btn--solid">
              View Products
            </Link>
            <Link to="/contact" className="about-btn about-btn--outline">
              Contact Us
            </Link>
          </div>
        </FadeSection>
      </main>

      <Footer />
    </div>
  );
}

export default About;
