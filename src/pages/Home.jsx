import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <header className="navbar-main">
        <Navbar />
      </header>
      <main className="hero-page-m">
        <HeroSection />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
