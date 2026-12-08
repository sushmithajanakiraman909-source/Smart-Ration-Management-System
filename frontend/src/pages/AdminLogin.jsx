
import { useNavigate } from 'react-router-dom';

function AdminLogin() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/admin-dashboard');
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '80px auto',
      padding: '30px',
      fontFamily: 'Arial',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      borderRadius: '12px'
    }}>
      <h1>Smart Ration</h1>
      <h2>Admin Login</h2>
      <p>Administration Portal</p>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Admin Username"
          required
          style={{
            width: '100%',
            padding: '12px',
            marginBottom: '15px',
            boxSizing: 'border-box'
          }}
        />

        <input
          type="password"
          placeholder="Admin Password"
          required
          style={{
            width: '100%',
            padding: '12px',
            marginBottom: '15px',
            boxSizing: 'border-box'
          }}
        />

        <button
          type="submit"
          style={{ width: '100%', padding: '12px', cursor: 'pointer' }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
