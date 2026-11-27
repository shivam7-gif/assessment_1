import { Link } from 'react-router-dom';
import CardNav from './CardNav';
import { useCart } from '../context/CartContext';

const RouterLink = ({ href, children, ...props }) => {
  if (href && href.startsWith('/')) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
};

const Navbar = () => {
  const { count, openCart } = useCart();

  const navItems = [
    {
      label: 'Products',
      description: 'Explore ASVA kitchen chimneys across 60, 75, and 90 cm.',
      links: [
        { label: 'All Products', href: '/products' },
        { label: 'ASVA Curve 2', href: '/products/asva-crv-02' },
        { label: 'ASVA BLDC Curve 1', href: '/products/asva-bldc-crv1' }
      ]
    },
    {
      label: 'About Us',
      description: 'Craftsmanship, silent BLDC motors, and enduring metal.',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Home', href: '/' }
      ]
    },
    {
      label: 'Contact & Cart',
      description: 'Sales inquiries, service support, and your shopping cart.',
      links: [
        { label: 'Contact Us', href: '/contact' },
        { label: `Cart (${count})` }
      ]
    }
  ];

  const handleLinkClick = link => {
    if (!link.href && link.label.startsWith('Cart')) {
      openCart();
    }
  };

  return (
    <CardNav
      logo={
        <span
          style={{
            fontWeight: 700,
            letterSpacing: '0.16em',
            fontSize: '15px',
            textTransform: 'uppercase'
          }}
        >
          ASVA
        </span>
      }
      logoAlt="ASVA INDIA LLP"
      logoHref="/"
      items={navItems}
      cta={{ label: 'Products', href: '/products' }}
      linkComponent={RouterLink}
      onLinkClick={handleLinkClick}
      theme="dark"
      surface="glass"
      cardEffect="rise"
      openOn="click"
    />
  );
};

export default Navbar;
