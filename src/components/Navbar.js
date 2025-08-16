import { useState } from "react";
import './Navbar.css'; // Optional separate CSS file
import {
  FiGift,
  FiBook,
  FiGlobe,
  FiSearch,
  FiTruck,
  FiUser,
  FiShoppingCart,
} from "react-icons/fi";
import { useCart } from "../Context/CartContext";
import CartDropDown from "./CartDropDown";
import { Link } from "react-router-dom";

export default function Navbar() {
  const iconSize = 22;
  const { cart } = useCart();
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [showAccountPanel, setShowAccountPanel] = useState(false);
  const [showStoreDropdown, setShowStoreDropdown] = useState(false);

  const toggleCartDropdown = () => {
    setShowCartDropdown(!showCartDropdown);
  };

  const closeCartDropdown = () => {
    setShowCartDropdown(false);
  };

  const toggleStoreDropdown = () => {
    setShowStoreDropdown((prev) => !prev);
  };

  const IconWithLabel = ({ icon: Icon, label, onClick }) => (
    <div
      className="icon-with-label"
      onClick={onClick}
      style={onClick ? { cursor: "pointer" } : {}}
    >
      <Icon size={iconSize} />
      <span>{label}</span>
    </div>
  );

  return (
    <>
      <style>{`
        .icon-with-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          color: #333;
          transition: all 0.2s ease;
          position: relative;
          padding: 8px 4px;
        }
        .icon-with-label:hover {
          color: #007bff;
        }
        .icon-with-label span {
          margin-top: 4px;
        }
        .cart-badge {
          position: absolute;
          top: 0;
          right: 0;
          background-color: #ff4444;
          color: white;
          border-radius: 50%;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: bold;
          transform: translate(25%, -25%);
        }
        .cart-container {
          position: relative;
        }

        /* Store Dropdown */
        .store-wrapper {
          position: relative;
        }
        .store-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          background-color: black;
          color: white;
          padding: 5px;
          border-radius: 5px;
          z-index: 999;
          min-width: 160px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        }
        .store-dropdown ul {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .store-dropdown li {
          padding: 5px 4px;
          cursor: pointer;
          font-size:11px;
        }
        .store-dropdown li:hover {
          background-color: #222;
        }

        /* Account Panel */
        .account-panel-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
        }
        .account-panel {
          position: fixed;
          top: 0;
          right: 0;
          width: 50%;
          max-width: 400px;
          height: 40%;
          background: white;
          z-index: 1000;
          box-shadow: -2px 0 10px rgba(0,0,0,0.1);
          animation: slideIn 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .account-panel-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        .account-panel .btn {
          width: 200px;
          margin-bottom: 10px;
        }
        .btn-close {
          background: transparent;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
        }
        @keyframes slideIn {
          from { right: -100%; }
          to { right: 0; }
        }

        /* --- Responsive Styles --- */

        /* Hide mobile currency by default */
        .mobile-left-currency {
          display: none;
        }
        /* Show desktop left icons by default */
        .desktop-left-icons {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .desktop-only {
          display: inline-flex;
        }

        @media (max-width: 767px) {
          /* Hide desktop left icons on mobile */
          .desktop-left-icons {
            display: none !important;
          }
          /* Show mobile currency on mobile */
          .mobile-left-currency {
            display: flex !important;
            align-items: center;
            gap: 0.5rem;
          }

          /* Hide delivery icon on mobile */
          .desktop-only {
            display: none !important;
          }

          /* Navbar container: left-center-right layout */
          .container-fluid {
            justify-content: space-between !important;
            align-items: center !important;
          }

          /* Left section: only mobile currency visible */
          .left-section {
            flex: 0 0 auto;
          }

          /* Center logo absolutely centered */
          .navbar-brand {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            flex: 0 0 auto;
          }

          /* Right section aligned right */
          .right-section {
            flex: 0 0 auto;
          }

          /* Hide all icon labels on mobile */
          .icon-with-label span {
            display: none;
          }
        }
      `}</style>

      <nav className="navbar bg-white shadow-sm px-3 py-2">
        <div className="container-fluid d-flex justify-content-between align-items-center flex-wrap">
          {/* Left Section */}
          <div className="left-section d-flex align-items-center gap-3">
            {/* Desktop Left Icons */}
            <div className="desktop-left-icons">
              {/* Gift icon first */}
              <Link
                to="/ideasreward"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <IconWithLabel icon={FiGift} label="IdeasReward" />
              </Link>

              <Link
                to="/lookbook"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <IconWithLabel icon={FiBook} label="Book" />
              </Link>

              <div className="store-wrapper">
                <div onClick={toggleStoreDropdown}>
                  <IconWithLabel icon={FiGlobe} label="Store" />
                </div>
                {showStoreDropdown && (
                  <div className="store-dropdown">
                    <ul>
                      <li>United Kingdom(Uk)</li>
                      <li>United Arab Emirates(UAE)</li>
                      <li>Pakistan & other Countries</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Left RS + PKR */}
            <div className="mobile-left-currency">
              <div
                className="rounded-circle border border-dark d-flex justify-content-center align-items-center"
                style={{
                  width: "30px",
                  height: "30px",
                  fontSize: "14px",
                  color: "black",
                }}
              >
                RS
              </div>
              <span
                className="fw-bold text-black"
                style={{ marginLeft: "-4px", fontSize: "18px" }}
              >
                PKR
              </span>
            </div>
          </div>

          {/* Center Logo ONLY */}
          <div className="navbar1 mx-auto">
            <Link to="/">
              <img src="/images/logo.svg" alt="Logo" height="20" />
            </Link>
          </div>

          {/* Right Section */}
          <div className="right-section d-flex align-items-center gap-4">
            <IconWithLabel icon={FiSearch} label="Search" />
            <Link
              to="/delivery"
              style={{ textDecoration: "none", color: "inherit" }}
              className="desktop-only"
            >
              <IconWithLabel icon={FiTruck} label="Delivery" />
            </Link>

            <IconWithLabel
              icon={FiUser}
              label="Account"
              onClick={() => setShowAccountPanel(true)}
            />

            <div className="cart-container">
              <IconWithLabel
                icon={FiShoppingCart}
                label="Cart"
                onClick={toggleCartDropdown}
              />
              {cart.totalItems > 0 && (
                <span className="cart-badge">
                  {cart.totalItems > 9 ? "9+" : cart.totalItems}
                </span>
              )}
              {showCartDropdown && (
                <>
                  <div
                    className="dropdown-backdrop"
                    style={{
                      position: "fixed",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      zIndex: 999,
                    }}
                    onClick={closeCartDropdown}
                  />
                  <CartDropDown onClose={closeCartDropdown} />
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Account Side Panel */}
      {showAccountPanel && (
        <>
          <div
            className="account-panel-backdrop"
            onClick={() => setShowAccountPanel(false)}
          ></div>
          <div className="account-panel" role="dialog" aria-modal="true">
            <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
              <h5 className="m-0">Account</h5>
              <button
                className="btn-close"
                aria-label="Close"
                onClick={() => setShowAccountPanel(false)}
              >
                &times;
              </button>
            </div>
            <div className="account-panel-content">
              <Link
                to="/login"
                className="btn btn-outline-primary"
                onClick={() => setShowAccountPanel(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-outline-secondary"
                onClick={() => setShowAccountPanel(false)}
              >
                Register
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
