import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Navbar component - shows navigation links based on user login status and role
function Navbar() {
  const navigate = useNavigate();

  // State to store the logged-in user data (read from Local Storage)
  const [user, setUser] = useState(null);

  // useEffect runs when component mounts to check if user is logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Listen for login/logout events so Navbar updates immediately
  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };

    // Custom event so Navbar refreshes without page reload
    window.addEventListener('userLogin', handleStorageChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('userLogin', handleStorageChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Logout function: clear Local Storage and go to login page
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    window.dispatchEvent(new Event('userLogin'));
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        MarketPlace
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        {/* Show buyer links only if logged-in user is a Buyer */}
        {user && user.role === 'buyer' && (
          <>
            <Link to="/products">Products</Link>
            <Link to="/payment">Payment</Link>
          </>
        )}

        {/* Show seller link only if logged-in user is a Seller */}
        {user && user.role === 'seller' && (
          <Link to="/seller">Seller Dashboard</Link>
        )}
      </div>

      <div className="navbar-links">
        {user ? (
          <>
            <span className="navbar-user">
              {user.name} ({user.role})
            </span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
