import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Login page - user chooses a role and enters name/email
function Login() {
  const navigate = useNavigate();

  // State for the selected role (default: 'buyer')
  const [role, setRole] = useState('buyer');
  // State for form input values
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!name || !email) {
      alert('Please fill in all fields.');
      return;
    }

    // Create user object and save to Local Storage
    const user = { name, email, role };
    localStorage.setItem('user', JSON.stringify(user));

    // Dispatch custom event so Navbar updates immediately
    window.dispatchEvent(new Event('userLogin'));

    // Redirect based on role
    if (role === 'seller') {
      navigate('/seller');
    } else {
      navigate('/products');
    }
  };

  return (
    <div className="form-container">
      <h2>Welcome to MarketPlace</h2>
      <p style={{ textAlign: 'center', marginBottom: '20px', color: '#7f8c8d' }}>
        Choose your role and login
      </p>

      {/* Role selector buttons */}
      <div className="role-selector">
        <button
          className={`role-btn ${role === 'buyer' ? 'active' : ''}`}
          onClick={() => setRole('buyer')}
        >
          Login as Buyer
        </button>
        <button
          className={`role-btn ${role === 'seller' ? 'active' : ''}`}
          onClick={() => setRole('seller')}
        >
          Login as Seller
        </button>
      </div>

      {/* Login form */}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button type="submit" className="btn">
          Login as {role === 'buyer' ? 'Buyer' : 'Seller'}
        </button>
      </form>
    </div>
  );
}

export default Login;
