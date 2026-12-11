import { Link } from 'react-router-dom';

const About = () => {
  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h2>About FoodBridge</h2>
          <p>
            A community-driven MERN stack platform dedicated to eliminating food waste
            and fighting hunger through technology.
          </p>
        </div>

        <div className="grid-2" style={{ marginBottom: '2rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '0.75rem', color: 'var(--primary-dark)' }}>
              Our Mission
            </h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              FoodBridge bridges the logistical gap between surplus food providers
              (restaurants, bakeries, caterers, and households) and registered
              charitable organizations or individuals in need.
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginBottom: '0.75rem', color: 'var(--primary-dark)' }}>
              How We Ensure Quality &amp; Trust
            </h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Every donation includes clear expiry dates, pickup windows, and
              locations. Role-based authentication and strict request state checks
              ensure food is claimed fairly and collected on time.
            </p>
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>Want to get involved?</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Register as a Donor to list surplus food or as a Receiver to claim meals
            for your community.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary">
              Join FoodBridge
            </Link>
            <Link to="/available-food" className="btn btn-outline">
              View Available Food
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
