import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>🌱 FoodBridge</h3>
            <p>
              Connecting restaurants, food donors, and charitable organizations to
              rescue surplus food and nourish communities.
            </p>
          </div>
          <div>
            <h4>Platform</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/available-food">Available Food</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Get Started</h4>
            <ul className="footer-links">
              <li>
                <Link to="/register">Register as Donor / NGO</Link>
              </li>
              <li>
                <Link to="/login">Sign In</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} FoodBridge. Built with the MERN Stack to reduce food wastage.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
