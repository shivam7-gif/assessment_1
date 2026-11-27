import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './OrderConfirmation.css';

function OrderConfirmation() {
  return (
    <div className="order-confirm-page">
      <header className="navbar-main">
        <Navbar />
      </header>
      <main className="order-confirm-main">
        <h1>Thank you, we have received your request</h1>
        <Link to="/products" className="order-confirm-link">
          Back to Products
        </Link>
      </main>
    </div>
  );
}

export default OrderConfirmation;

