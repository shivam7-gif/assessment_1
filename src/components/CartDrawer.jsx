import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartDrawer.css';

function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, updateQty, removeItem } = useCart();
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCart();
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (prevFocus instanceof HTMLElement) prevFocus.focus();
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const hasMissingPrice = items.some(item => typeof item.price !== 'number');

  return (
    <div className="cart-backdrop" onClick={closeCart} role="presentation">
      <aside
        ref={drawerRef}
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={e => e.stopPropagation()}
      >
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title" aria-live="polite">
            Cart ({count})
          </h2>
          <button ref={closeBtnRef} type="button" className="cart-drawer__close" onClick={closeCart}>
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer__empty">
            <p>Your cart is empty</p>
            <Link to="/products" className="cart-drawer__link" onClick={closeCart}>
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer__items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item__media">
                    {item.image ? (
                      <img src={item.image} alt={item.name} loading="lazy" />
                    ) : (
                      <span className="cart-item__fallback">{item.modelCode}</span>
                    )}
                  </div>
                  <div className="cart-item__info">
                    <div className="cart-item__name">{item.name}</div>
                    <div className="cart-item__code">{item.modelCode}</div>
                    <div className="cart-item__controls">
                      <div className="cart-stepper" role="group" aria-label={`Quantity for ${item.name}`}>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button type="button" className="cart-item__remove" onClick={() => removeItem(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="cart-item__price">
                    {typeof item.price === 'number' ? `$${(item.price * item.qty).toFixed(2)}` : 'On request'}
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-drawer__footer">
              <div className="cart-drawer__subtotal">
                <span>Subtotal</span>
                <span>{hasMissingPrice ? 'Price on request' : `$${subtotal.toFixed(2)}`}</span>
              </div>
              <button
                type="button"
                className="cart-drawer__checkout"
                onClick={() => {
                  closeCart();
                  navigate('/checkout');
                }}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;

