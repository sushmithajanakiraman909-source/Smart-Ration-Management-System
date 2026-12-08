
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './UserDashboard.css';

function UserDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products');
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error('Unable to fetch products');
        }

        setProducts(result.data);
      } catch (err) {
        setError('Unable to connect to the server. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="user-dashboard">
      <header className="dashboard-header">
        <div className="dashboard-logo">
          <span>🌾</span>
          <h2>Smart Ration</h2>
        </div>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/user-login">Logout</Link>
        </nav>
      </header>

      <main className="dashboard-content">
        <section className="welcome-section">
          <div>
            <p className="welcome-label">USER DASHBOARD</p>
            <h1>Welcome Back!</h1>
            <p>Check your ration products, prices and availability.</p>
          </div>
          <div className="welcome-icon">🛒</div>
        </section>

        <section className="summary-cards">
          <div className="summary-card">
            <span>📦</span>
            <div>
              <h3>{products.length}</h3>
              <p>Available Products</p>
            </div>
          </div>

          <div className="summary-card">
            <span>🏪</span>
            <div>
              <h3>{products[0]?.shop_name || 'Loading...'}</h3>
              <p>Ration Shop</p>
            </div>
          </div>

          <div className="summary-card">
            <span>📊</span>
            <div>
              <h3>
                {products.reduce(
                  (total, product) => total + Number(product.quantity || 0),
                  0
                )}
              </h3>
              <p>Total Sample Stock</p>
            </div>
          </div>
        </section>

        <section className="products-section">
          <div className="section-heading">
            <div>
              <h2>Ration Products</h2>
              <p>View product prices and available stock.</p>
            </div>
          </div>

          {loading && <p>Loading products...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && (
            <div className="products-table-wrapper">
              <table className="products-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Unit</th>
                    <th>Available Stock</th>
                    <th>Shop</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.product_name}</td>
                      <td>₹{Number(product.price).toFixed(2)}</td>
                      <td>{product.unit}</td>
                      <td>{product.quantity ?? 0}</td>
                      <td>{product.shop_name || 'Not assigned'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {products.length === 0 && (
                <p>No products available.</p>
              )}
            </div>
          )}
        </section>

        <p className="dashboard-note">
          Note: Product prices and stock shown are sample demonstration data.
        </p>
      </main>
    </div>
  );
}

export default UserDashboard;
