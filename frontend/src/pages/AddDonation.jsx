import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CATEGORIES = [
  'Cooked Food',
  'Raw Ingredients',
  'Packaged Food',
  'Bakery',
  'Beverages',
  'Fruits & Vegetables',
  'Other',
];

const AddDonation = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    foodName: '',
    description: '',
    category: 'Cooked Food',
    quantity: '',
    image: '',
    location: '',
    expiryDate: '',
    pickupTime: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (new Date(formData.expiryDate) <= new Date()) {
      setError('Expiry date and time must be in the future.');
      return;
    }

    try {
      setLoading(true);
      await api.post('/donations', formData);
      navigate('/my-donations');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create donation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '680px' }}>
        <div className="card">
          <h2 style={{ marginBottom: '0.4rem' }}>Add Surplus Food Donation</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Provide accurate food details so receivers can safely request and collect it.
          </p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="grid-2" style={{ gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="foodName">
                  Food Name
                </label>
                <input
                  id="foodName"
                  name="foodName"
                  type="text"
                  className="form-control"
                  placeholder="e.g., Veg Biryani & Curry"
                  value={formData.foodName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="category">
                  Food Category
                </label>
                <select
                  id="category"
                  name="category"
                  className="form-control"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">
                Food Description
              </label>
              <textarea
                id="description"
                name="description"
                rows="3"
                className="form-control"
                placeholder="Describe packaging, dietary info (veg/non-veg), and freshness..."
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid-2" style={{ gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="quantity">
                  Quantity
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="text"
                  className="form-control"
                  placeholder="e.g., 20 meals or 5 kg"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="pickupTime">
                  Available Pickup Time
                </label>
                <input
                  id="pickupTime"
                  name="pickupTime"
                  type="text"
                  className="form-control"
                  placeholder="e.g., 6:00 PM - 9:00 PM"
                  value={formData.pickupTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="grid-2" style={{ gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="location">
                  Pickup Location
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  className="form-control"
                  placeholder="Full pickup address"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="expiryDate">
                  Expiry Date &amp; Time
                </label>
                <input
                  id="expiryDate"
                  name="expiryDate"
                  type="datetime-local"
                  className="form-control"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="image">
                Food Image URL (Optional)
              </label>
              <input
                id="image"
                name="image"
                type="url"
                className="form-control"
                placeholder="https://example.com/food.jpg"
                value={formData.image}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Publishing...' : 'Publish Donation'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddDonation;
