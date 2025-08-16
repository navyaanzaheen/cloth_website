import { useCart } from '../Context/CartContext';
import { FiX, FiShoppingBag, FiArrowLeft, FiPlus, FiMinus } from 'react-icons/fi';
import './cartdropdown.css';

const CartDropDown = ({ onClose }) => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  return (
    <div className="fullpage-cart">
      {/* Cart Header */}
      <div className="cart-header">
        <div className="header-content">
          <button className="back-btn" onClick={onClose}>
            <FiArrowLeft />
          </button>
          <h1 className="cart-title">Your Shopping Cart</h1>
          <div className="cart-count">{cart.totalItems} {cart.totalItems === 1 ? 'item' : 'items'}</div>
        </div>
      </div>

      {/* Cart Content */}
      <div className="cart-main">
        {cart.items.length === 0 ? (
          <div className="empty-cart">
            <FiShoppingBag className="empty-icon" />
            <h2>Your cart is empty</h2>
            <p>Browse our collection to find something you love</p>
            <button className="shop-btn" onClick={onClose}>
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="cart-items">
              {cart.items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-image-container">
                    <img src={item.image} alt={item.name} className="item-image" />
                  </div>
                  <div className="item-details">
                    <div className="item-header">
                      <h3 className="item-name">{item.name}</h3>
                      <button 
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                      >
                        <FiX />
                      </button>
                    </div>
                    <p className="item-price">PKR {item.price.toLocaleString()}</p>
                    
                    <div className="quantity-control">
                      <button 
                        className="quantity-btn minus"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <FiMinus />
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn plus"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <FiPlus />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <h3 className="summary-title">Order Summary</h3>
              
              <div className="summary-row">
                <span>Subtotal</span>
                <span>PKR {cart.totalPrice.toLocaleString()}</span>
              </div>
              
              <div className="summary-row">
                <span>Shipping</span>
                <span className="shipping-info">Calculated at checkout</span>
              </div>
              
              <div className="summary-row total">
                <span>Estimated Total</span>
                <span className="total-amount">PKR {cart.totalPrice.toLocaleString()}</span>
              </div>
              
              <button className="checkout-btn">
                Proceed to Checkout
              </button>
              
              <div className="secondary-actions">
                <button className="continue-btn" onClick={onClose}>
                  <FiArrowLeft /> Continue Shopping
                </button>
                <button className="clear-btn" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartDropDown;