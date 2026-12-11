import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
  const [stats, setStats] = useState({
    totalDonations: 0,
    availableFood: 0,
    completedDonations: 0,
  });

  useEffect(() => {
    const fetchPublicStats = async () => {
      try {
        const { data } = await api.get('/donations');
        const list = data.donations || [];
        setStats({
          totalDonations: list.length,
          availableFood: list.filter((d) => d.status === 'Available').length,
          completedDonations: list.filter((d) => d.status === 'Completed').length,
        });
      } catch {
        // Keep zero defaults if backend is offline during UI preview
      }
    };
    fetchPublicStats();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-badge">Zero Hunger • Zero Food Waste</span>
            <h1>
              Bridge the Gap Between <span>Surplus Food</span> &amp; People in Need
            </h1>
            <p>
              FoodBridge empowers restaurants, event organizers, and households to
              donate excess fresh food while enabling NGOs and community receivers to
              claim and distribute it before it goes to waste.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">
                Donate or Receive Food
              </Link>
              <Link to="/available-food" className="btn btn-outline">
                Browse Available Food
              </Link>
            </div>
          </div>

          <div className="hero-card">
            <h3 style={{ marginBottom: '1rem', color: 'var(--primary-dark)' }}>
              Live Platform Impact
            </h3>
            <div className="grid-2" style={{ gap: '1rem' }}>
              <div className="card" style={{ background: 'var(--primary-soft)' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-dark)' }}>
                  {stats.totalDonations}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Total Donations Listed
                </div>
              </div>
              <div className="card" style={{ background: 'var(--primary-soft)' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-dark)' }}>
                  {stats.availableFood}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Available Right Now
                </div>
              </div>
              <div className="card" style={{ background: 'var(--primary-soft)', gridColumn: 'span 2' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-dark)' }}>
                  {stats.completedDonations}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Completed Food Rescues
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Introduction */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Why FoodBridge?</h2>
            <p>
              Every day, tons of edible food are discarded by restaurants and caterers
              while local shelters and families struggle to find meals. FoodBridge
              creates a trusted, real-time digital bridge between donors and receivers.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Three simple steps to rescue surplus food and track every meal.</p>
          </div>
          <div className="grid-3">
            <div className="card">
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🍱</div>
              <h3 style={{ marginBottom: '0.5rem' }}>1. Donors List Surplus Food</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Restaurants or individuals post food details, quantity, pickup window,
                and expiry date in seconds.
              </p>
            </div>
            <div className="card">
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🤝</div>
              <h3 style={{ marginBottom: '0.5rem' }}>2. Receivers Submit Requests</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Verified NGOs and receivers search available food by name or category
                and send a pickup request.
              </p>
            </div>
            <div className="card">
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>✅</div>
              <h3 style={{ marginBottom: '0.5rem' }}>3. Approve, Pickup &amp; Complete</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Donors approve a request, coordinate pickup, and mark the donation as
                completed once collected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Platform Features</h2>
            <p>Built with role-based security and real-time workflow validation.</p>
          </div>
          <div className="grid-4">
            <div className="card">
              <h4 style={{ marginBottom: '0.4rem', color: 'var(--primary-dark)' }}>
                Role-Based Dashboards
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Dedicated workspaces for Donors, Receivers, and Platform Admins.
              </p>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: '0.4rem', color: 'var(--primary-dark)' }}>
                Smart Search &amp; Filters
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Find surplus food quickly by dish name or food category.
              </p>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: '0.4rem', color: 'var(--primary-dark)' }}>
                Expiry Protection
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Automatically prevents requests for expired or already-claimed food.
              </p>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: '0.4rem', color: 'var(--primary-dark)' }}>
                Admin Moderation
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Full analytics, user oversight, and listing moderation tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section">
        <div className="container">
          <div
            className="card"
            style={{
              background: 'var(--primary)',
              color: '#fff',
              textAlign: 'center',
              padding: '3rem 1.5rem',
            }}
          >
            <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>
              Ready to Make Every Meal Count?
            </h2>
            <p style={{ maxWidth: '600px', margin: '0 auto 1.5rem', opacity: 0.92 }}>
              Join FoodBridge today as a Donor or Receiver and help build a hunger-free,
              waste-free community.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link
                to="/register"
                className="btn"
                style={{ background: '#fff', color: 'var(--primary-dark)' }}
              >
                Create Free Account
              </Link>
              <Link
                to="/about"
                className="btn"
                style={{ borderColor: '#fff', color: '#fff' }}
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
