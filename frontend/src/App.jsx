
import './App.css'
import { Link } from 'react-router-dom'

const products = [
  { name: 'Rice', quantity: '25 kg', status: 'Available', icon: '🌾', color: 'green' },
  { name: 'Sugar', quantity: '2 kg', status: 'Low Stock', icon: '🍬', color: 'orange' },
  { name: 'Wheat', quantity: '5 kg', status: 'Available', icon: '🌿', color: 'green' },
  { name: 'Palm Oil', quantity: '1 litre', status: 'Available', icon: '🫗', color: 'green' },
]

const features = [
  {
    icon: '📦',
    title: 'Real-time Stock Updates',
    description: 'Check the availability of ration products before visiting your assigned shop.',
  },
  {
    icon: '📅',
    title: 'Distribution Schedule',
    description: 'Stay informed about upcoming distribution dates and collection timings.',
  },
  {
    icon: '🔔',
    title: 'Instant Notifications',
    description: 'Get updates about stock availability, distribution and important announcements.',
  },
  {
    icon: '📍',
    title: 'Shop Information',
    description: 'Find your assigned ration shop, address and contact information easily.',
  },
]

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">S</span>
          <span>Smart<span className="brand-highlight">Ration</span></span>
        </a>

        <nav className="nav-links">
          <a href="#home" className="active-link">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </nav>

        <Link to="/user-login" className="nav-button">
          Login <span>↗</span>
        </Link>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot"></span>
              SMART PUBLIC DISTRIBUTION SYSTEM
            </div>

            <h1>
              Your Ration.
              <br />
              <span>Smarter & Simpler.</span>
            </h1>

            <p className="hero-description">
              A smarter way to access ration information. Check product
              availability, track distribution schedules and stay updated
              before visiting your ration shop.
            </p>

            <div className="hero-actions">
              <a href="#features" className="primary-button">
                Explore Services <span>→</span>
              </a>
              <a href="#how-it-works" className="text-button">
                How it works <span>↗</span>
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">✓</div>
              <p>Simple access. Better planning. Less waiting.</p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="dashboard-card">
              <div className="dashboard-top">
                <div>
                  <span className="dashboard-label">YOUR RATION OVERVIEW</span>
                  <h3>Shop Dashboard</h3>
                </div>
                <div className="dashboard-menu">•••</div>
              </div>

              <div className="shop-info">
                <div className="shop-symbol">⌂</div>
                <div>
                  <strong>Assigned Ration Shop</strong>
                  <span>Shop No. 024 · Sample location</span>
                </div>
                <span className="open-status">● Active</span>
              </div>

              <div className="stock-heading">
                <h4>Product Availability</h4>
                <span>Sample data</span>
              </div>

              <div className="product-list">
                {products.map((product) => (
                  <div className="product-row" key={product.name}>
                    <div className="product-details">
                      <div className="product-icon">{product.icon}</div>
                      <div>
                        <strong>{product.name}</strong>
                        <span>{product.quantity} / card</span>
                      </div>
                    </div>
                    <span className={`stock-status ${product.color}`}>
                      {product.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="schedule-box">
                <div className="schedule-icon">▦</div>
                <div>
                  <span>UPCOMING DISTRIBUTION</span>
                  <strong>Check your schedule</strong>
                </div>
                <span className="schedule-arrow">→</span>
              </div>
            </div>

            <div className="floating-note">
              <span className="floating-check">✓</span>
              <div>
                <strong>Stay informed</strong>
                <span>Plan your visit easily</span>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stat-item">
            <span className="stat-icon">📦</span>
            <div><strong>Stock Tracking</strong><span>Product availability</span></div>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🗓️</span>
            <div><strong>Easy Scheduling</strong><span>Distribution updates</span></div>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🔔</span>
            <div><strong>Timely Updates</strong><span>Important notifications</span></div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-tag">WHAT WE OFFER</span>
            <h2>Everything you need,<br /><span>all in one place.</span></h2>
            <p>
              Access essential ration services through one simple and
              convenient platform.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature, index) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <span className="feature-number">0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#how-it-works" className="feature-link">
                  Learn more <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="how-heading">
            <span className="section-tag">SIMPLE PROCESS</span>
            <h2>How Smart Ration works</h2>
            <p>Three simple steps to make your ration experience easier.</p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">👤</div>
              <h3>Login Securely</h3>
              <p>Access your account using your registered mobile number.</p>
            </div>
            <div className="step-connector">→</div>
            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">📊</div>
              <h3>Check Availability</h3>
              <p>View product stock, prices and your distribution schedule.</p>
            </div>
            <div className="step-connector">→</div>
            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">🏪</div>
              <h3>Plan Your Visit</h3>
              <p>Visit your ration shop with the information you need.</p>
            </div>
          </div>
        </section>

        <section className="cta-section" id="about">
          <div>
            <span className="section-tag">A BETTER WAY TO STAY INFORMED</span>
            <h2>Make every ration shop visit count.</h2>
            <p>Get the information you need before you make the trip.</p>
          </div>
          <Link to="/user-login" className="cta-button">
            Get Started <span>→</span>
          </Link>
        </section>

        <section className="login-options" id="login">
          <div className="section-heading">
            <span className="section-tag">ACCESS YOUR ACCOUNT</span>
            <h2>Choose your login</h2>
            <p>Select the appropriate portal to continue.</p>
          </div>

          <div className="login-options-grid">
            <div className="login-option-card">
              <div className="feature-icon">👤</div>
              <h3>Ration Card Holder</h3>
              <p>Check product availability, distribution dates and shop details.</p>
              <Link to="/user-login" className="primary-button">
                User Login <span>→</span>
              </Link>
            </div>

            <div className="login-option-card">
              <div className="feature-icon">🛡️</div>
              <h3>Shop Administrator</h3>
              <p>Manage products, update stock and maintain distribution details.</p>
              <Link to="/admin-login" className="primary-button">
                Admin Login <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand">
              <span className="brand-icon">S</span>
              <span>Smart<span className="brand-highlight">Ration</span></span>
            </a>
            <p>Making ration information simpler, clearer and more accessible.</p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <a href="#features">Stock Updates</a>
            <a href="#features">Distribution Schedule</a>
            <a href="#features">Shop Information</a>
          </div>

          <div className="footer-column">
            <h4>Account</h4>
            <Link to="/user-login">User Login</Link>
            <Link to="/admin-login">Admin Login</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Smart Ration Management System</span>
          <span>Academic Project · Demo Version</span>
        </div>
        <p className="demo-disclaimer">
          Demo project: Stock, shop and schedule information displayed here is sample data,
          not live government information.
        </p>
      </footer>
    </div>
  )
}

export default App
