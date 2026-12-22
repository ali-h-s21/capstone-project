import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      {/* Brand and Social Links */}{" "}
      <div className="site-footer__brand">
        <img src="/assests/Logo-white.svg" alt="Little Lemon logo" />
        <p>
          Good food, good company, and a little taste of the Mediterranean. Your
          table is always waiting at Little Lemon.
        </p>
        <div className="site-footer__social" aria-label="Social media links">
          <a href="https://www.instagram.com" aria-label="Instagram">
            ◎
          </a>

          <a href="https://www.facebook.com" aria-label="Facebook">
            f
          </a>

          <a href="https://x.com" aria-label="X">
            ×
          </a>
        </div>
      </div>
      {/* Navigation Links */}
      <nav className="site-footer__column" aria-label="Footer navigation">
        <h2>Navigation</h2>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/menu">Menu</Link>
          </li>
          <li>
            <Link to="/reservations">Reservations</Link>
          </li>
          <li>
            <Link to="/order-online">Order Online</Link>
          </li>
        </ul>
      </nav>
      {/* Restaurant Information */}
      <div className="site-footer__column">
        <h2>Find our table</h2>

        <p>1842 North Clark Street</p>
        <p>Chicago, Illinois 60614</p>
        <p>
          Tuesday – Thursday: <br /> 4 PM – 9 PM
        </p>
        <p>
          Friday – Sunday:
          <br /> 11 AM – 10 PM
        </p>
      </div>
      {/* Contact Information */}
      <div className="site-footer__column">
        <h2>Get in touch</h2>

        <p>(123) 456-789</p>

        <p>
          <a href="mailto:contact@littlelemon.com">contact@littlelemon.com</a>
        </p>

        <p>Celebrate with us</p>
        <p>We're happy to hear from you</p>
      </div>
      {/* Copyright and Legal Links */}
      <div className="site-footer__bottom">
        <p>© 2026 Little Lemon. All rights reserved.</p>

        <p>
          <Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link> ·{" "}
          <Link to="/gift-cards">Gift cards</Link>
        </p>
      </div>
    </footer>
  );
}
export default Footer;
