import React, { useState } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import PropTypes from 'prop-types';
import { useCart } from '../Context/CartContext';
import './AddToCart.css';

const AddToCart = ({ product, onClose }) => {
  const { addToCart } = useCart();

  // To avoid hook conditional calls, define sizes first (fallback to empty array if product is missing)
  const isSetProduct = product?.name?.toLowerCase().includes('set') || false;
  const sizes = isSetProduct ? ['DB', 'K'] : ['SM', 'M', 'L'];

  // Hooks must be declared unconditionally
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(sizes[0] || null);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [loading, setLoading] = useState(false);

  // Now return null early if product missing
  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize && sizes.length > 0) {
      alert('Please select a size');
      return;
    }

    setLoading(true);

    const cartItem = {
      ...product,
      quantity,
      selectedSize,
      selectedColor,
      id: `${product.id}-${selectedSize || ''}-${selectedColor || ''}`
    };

    setTimeout(() => {
      addToCart(cartItem);
      setLoading(false);
      onClose();
    }, 1000);
  };

  const calculateDiscountPrice = () => {
    if (product.discount && product.discount > 0) {
      return Math.floor(product.price * (1 - product.discount / 100));
    }
    return null;
  };

  const discountedPrice = calculateDiscountPrice();

  return (
    <div className="add-to-cart-overlay" onClick={onClose}>
      <div className="add-to-cart-container" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">&times;</button>

        <div className="product-image">
          <img src={product.image} alt={product.name} />
          {product.discount > 0 && <span className="discount-badge">{product.discount}% OFF</span>}
          {product.isNew && <span className="new-badge">New</span>}
        </div>

        <div className="product-details">
          <h2>{product.name}</h2>

          <div className="price-section">
            {discountedPrice ? (
              <>
                <span className="current-price">PKR {discountedPrice.toLocaleString('en-PK')}</span>
                <span className="original-price">PKR {product.price.toLocaleString('en-PK')}</span>
              </>
            ) : (
              <span className="current-price">PKR {product.price.toLocaleString('en-PK')}</span>
            )}
          </div>

          {product.stock <= 5 && product.stock > 0 && (
            <p className="stock-warning">Only {product.stock} items left!</p>
          )}
          {product.stock === 0 && <p className="out-of-stock">Out of Stock</p>}

          {/* Sizes selector */}
          <div className="variant-selector">
            <label>Size:</label>
            <div className="variant-options">
              {sizes.map(size => (
                <button
                  key={size}
                  className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                  type="button"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color selector */}
          {product.colors && (
            <div className="variant-selector">
              <label>Color:</label>
              <div className="variant-options">
                {product.colors.map(color => (
                  <button
                    key={color}
                    className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                    aria-label={color}
                    type="button"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity control */}
          <div className="quantity-control mt-3">
            <label>Quantity:</label>
            <div className="quantity-selector">
              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                disabled={quantity <= 1 || loading}
                aria-label="Decrease quantity"
                type="button"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(prev => prev + 1)}
                disabled={loading || (product.stock && quantity >= product.stock)}
                aria-label="Increase quantity"
                type="button"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock === 0 || loading}
            aria-label={`Add ${quantity} ${product.name} to cart`}
            type="button"
          >
            {loading ? (
              <>
                <span className="spinner" /> Adding...
              </>
            ) : (
              <>
                <FaShoppingCart className="cart-icon" />
                {product.stock === 0 ? 'Out of Stock' : `Add to Cart (${quantity})`}
              </>
            )}
          </button>

          <div className="product-meta">
            {product.description && <p className="product-description">{product.description}</p>}
            <p className="delivery-info">Free delivery on orders over PKR 2000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

AddToCart.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    discount: PropTypes.number,
    isNew: PropTypes.bool,
    stock: PropTypes.number,
    colors: PropTypes.arrayOf(PropTypes.string),
    description: PropTypes.string,
  }),
  onClose: PropTypes.func.isRequired,
};

export default AddToCart;
