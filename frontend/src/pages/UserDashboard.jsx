
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './UserDashboard.css';

function UserDashboard() {
  const [products, setProducts] = useState([]);
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [productsResponse, shopsResponse] = await Promise.all([
          fetch('http://localhost:5000/api/products'),
          fetch('http://localhost:5000/api/shops')
        ]);

        const productsResult = await productsResponse.json();
        const shopsResult = await shopsResponse.json();

        if (!productsResponse.ok || !productsResult.success) {
          throw new Error('Unable to fetch products');
        }

        if (!shopsResponse.ok || !shopsResult.success) {
          throw new Error('Unable to fetch shop details');
        }

        setProducts(productsResult.data);
        setShops(shopsResult.data);
      } catch (err) {
        setError('Unable to connect to the server. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalStock = products.reduce(
    (total, product) => total + Number(product.quantity || 0),
    0
  );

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
              <h3>{shops.length}</h3>
              <p>Ration Shops</p>
            </div>
          </div>

          <div className="summary-card">
            <span>📊</span>
            <div>
              <h3>{totalStock}</h3>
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

          {loading && <p>Loading dashboard data...</p>}
          {error && <p className="error-message">{error}</p>}

          {!loading && !error && (
            <>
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

                {products.length === 0 && <p>No products available.</p>}
              </div>

              <section className="shop-details-section">
                <div className="section-heading">
                  <div>
                    <h2>🏪 Ration Shop Details</h2>
                    <p>Find your ration shop information.</p>
                  </div>
                </div>

                <div className="summary-cards">
                  {shops.map((shop) => (
                    <div className="summary-card" key={shop.id}>
                      <span>🏬</span>
                      <div>
                        <h3>{shop.shop_name}</h3>
                        <p>Shop Code: {shop.shop_code}</p>
                        <p>Address: {shop.address}</p>
                        <p>District: {shop.district}</p>
                      </div>
                    </div>
                  ))}

                  {shops.length === 0 && <p>No shop details available.</p>}
                </div>
              </section>
            </>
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
