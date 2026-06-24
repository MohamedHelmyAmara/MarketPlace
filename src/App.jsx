import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import SellerDashboard from './pages/SellerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import ProductDetails from './pages/ProductDetails';
import Payment from './pages/Payment';

function App() {
  return (
    <div className="app">
      {/* Navbar is shown on all pages */}
      <Navbar />
      <div className="main-content">
        <Routes>
          {/* Login page is the default/home page */}
          <Route path="/" element={<Login />} />
          <Route path="/seller" element={<SellerDashboard />} />
          <Route path="/products" element={<BuyerDashboard />} />
          {/* Dynamic route for product details using product ID */}
          <Route path="/product/:productId" element={<ProductDetails />} />
          <Route path="/payment" element={<Payment />} />
          {/* Redirect any unknown routes to home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
