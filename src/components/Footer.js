// components/Footer.js
import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer
      className="py-5 mt-5"
      style={{ backgroundColor: "#e8e6e7", color: "black" }}
    >
      <div className="container">
        <div className="row">
          {/* Column 1 */}
          <div className="col-6 col-md-2 mb-4">
            <h5 className="fw-bold mb-3">About GulAhmed</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-decoration-none">
                  ABOUT US
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  COMPANY
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  CAREERS
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  STORE LOCATION
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  BLOG
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="col-6 col-md-2 mb-4">
            <h5 className="fw-bold mb-3">MY ACCOUNT</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/login" className="text-decoration-none">
                  LOGIN
                </a>
              </li>
              <li>
                <a href="/register" className="text-decoration-none">
                  CREATE ACCOUNT
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  ACCOUNT INFO
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  ORDER HISTORY
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  ORDER STATUS
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-6 col-md-2 mb-4">
            <h5 className="fw-bold mb-3">CUSTOMER CARE</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-decoration-none">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  SERVICES
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  CONTACT US
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  PRIVACY POLIOCY
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  SHIPPING POLICY
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  CUSTOMER FEEDBACK
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  REQUEST A CALLBACK
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  COMPLAINT/INQUIRY FORM
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  RETURN AND EXCHANGE POLICY
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="col-6 col-md-2 mb-4">
            <h5 className="fw-bold mb-3">FIND US ON</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-decoration-none">
                  FACEBOOK
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  INSTAGRAM
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  TWITTER
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  YOUTUBE
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  TIKTOK
                </a>
              </li>
              <li>
                <a href="/" className="text-decoration-none">
                  WHATS APP
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 */}
          <div className="col-6 col-md-2 mb-4">
            <h5 className="fw-bold mb-3">SIGN UP FOR IDEAS UPDATE</h5>

            <div className="mt-3" style={{ width: "100%", lineHeight: "1.6", fontSize:"12px" }}>
              <p>
                By entering your email address below, you consent to receiving
                our newsletter with access to our latest collections, events and
                initiatives. More details on this are provided in our{" "}
                <a
                  href="/privacy-policy"
                  style={{ textDecoration: "none", color: "black" }}
                >
                  Privacy Policy
                </a>
              </p>
            </div>

            <form>
              {/* Email Input with SVG */}
              <div
                className="position-relative mb-4"
                style={{ width: "500px", maxWidth: "200%" }}
              >
                <input
                  type="email"
                  className="form-control"
                  id="emailInput"
                  placeholder="Email"
                  style={{
                    paddingRight: "40px", // space for the icon
                    fontSize: "16px",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    right: "15px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="angle-right"
                    className="svg-inline--fa fa-angle-right"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 256 512"
                    width="20"
                    height="20"
                  >
                    <path
                      fill="currentColor"
                      d="M64 448c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L178.8 256L41.38 118.6c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l160 160c12.5 12.5 12.5 32.75 0 45.25l-160 160C80.38 444.9 72.19 448 64 448z"
                    ></path>
                  </svg>
                </span>
              </div>

              {/* WhatsApp Input with SVG */}
              <div
                className="position-relative"
                style={{ width: "500px", maxWidth: "200%" }}
              >
                <input
                  type="tel"
                  className="form-control"
                  id="whatsappInput"
                  placeholder="WhatsApp number"
                  style={{
                    paddingRight: "40px",
                    fontSize: "16px",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    right: "15px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="angle-right"
                    className="svg-inline--fa fa-angle-right"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 256 512"
                    width="20"
                    height="20"
                  >
                    <path
                      fill="currentColor"
                      d="M64 448c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L178.8 256L41.38 118.6c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l160 160c12.5 12.5 12.5 32.75 0 45.25l-160 160C80.38 444.9 72.19 448 64 448z"
                    ></path>
                  </svg>
                </span>
              </div>
            </form>

            <div className="mt-4" style={{ fontSize: "14px", lineHeight: "1.6" }}>
              <p className="mb-1" style={{ fontWeight: "bold" }}>FOR CORPORATE INQUIRIES</p>
              <p className="mb-1" style={{ textTransform: "uppercase", letterSpacing: "0.5px" }}>BY EMAIL</p>
              <p className="mb-1">
                <a href="mailto:corporate@ideas.com.pk" style={{textDecoration: "none" }}>
                  corporate@ideas.com.pk
                </a>
              </p>
             
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="d-flex justify-content-between align-items-center mt-4" style={{ borderTop: "1px solid #ccc", paddingTop: "10px" }}>
          {/* Left Side: Payment Logos */}
          <div className="d-flex gap-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
              alt="Visa"
              style={{ height: "30px", objectFit: "contain" }}
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
              alt="MasterCard"
              style={{ height: "30px", objectFit: "contain" }}
            />
          </div>

          {/* Right Side: Copyright Text */}
          <div  style={{ fontSize: "14px", color: "#333",marginRight:"16%" }}>
            © Gul Ahmed Textile Mills Limited.
          </div>
        </div>
      </div>
    </footer>
  );
}
