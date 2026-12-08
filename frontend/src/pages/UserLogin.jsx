
import { useNavigate } from 'react-router-dom';

function UserLogin() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/user-dashboard');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto', padding: '30px', fontFamily: 'Arial' }}>
      <h1>Smart Ration</h1>
      <h2>User Login</h2>
      <p>Login to your ration account</p>

      <form onSubmit={handleLogin}>
        <input
          type="tel"
          placeholder="Enter Mobile Number"
          required
          style={{ width: '100%', padding: '12px', marginBottom: '15px', boxSizing: 'border-box' }}
        />

        <input
          type="text"
          placeholder="Enter Ration Card Number"
          required
          style={{ width: '100%', padding: '12px', marginBottom: '15px', boxSizing: 'border-box' }}
        />

        <button type="submit" style={{ width: '100%', padding: '12px', cursor: 'pointer' }}>
          Continue
        </button>
      </form>
    </div>
  );
}

export default UserLogin;
