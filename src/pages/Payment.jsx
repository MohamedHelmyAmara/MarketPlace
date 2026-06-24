import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Payment page - demo page that saves card info to Local Storage only
// No real payment processing happens here
function Payment() {
  const navigate = useNavigate();

  // Check if user is logged in as buyer; if not, redirect to login
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/');
    } else {
      const user = JSON.parse(storedUser);
      if (user.role !== 'buyer') {
        navigate('/');
      }
    }
  }, [navigate]);

  // State for payment form fields
  const [cardHolderName, setCardHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');

  // Load previously saved payment data from Local Storage (if any)
  useEffect(() => {
    const savedPayment = localStorage.getItem('payment');
    if (savedPayment) {
      const paymentData = JSON.parse(savedPayment);
      setCardHolderName(paymentData.cardHolderName || '');
      setCardNumber(paymentData.cardNumber || '');
      setExpiryDate(paymentData.expiryDate || '');
    }
  }, []);

  // Handle form submission - save payment data to Local Storage
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!cardHolderName || !cardNumber || !expiryDate) {
      alert('Please fill in all payment fields.');
      return;
    }

    // Create payment object and save to Local Storage
    const paymentData = {
      cardHolderName,
      cardNumber,
      expiryDate,
    };
    localStorage.setItem('payment', JSON.stringify(paymentData));

    alert('Payment information saved successfully! (Demo only - no real payment processed)');
  };

  return (
    <div className="form-container">
      <h2>Payment Information</h2>
      <p style={{ textAlign: 'center', marginBottom: '20px', color: '#7f8c8d' }}>
        Demo payment page - data is saved only to your browser
      </p>

      {/* Simple card preview to show what the user is typing */}
      <div className="card-preview">
        <div className="card-preview-number">
          {cardNumber || '•••• •••• •••• ••••'}
        </div>
        <div className="card-preview-bottom">
          <div>
            <div className="card-preview-label">Card Holder</div>
            <div>{cardHolderName || 'Your Name'}</div>
          </div>
          <div>
            <div className="card-preview-label">Expires</div>
            <div>{expiryDate || 'MM/YY'}</div>
          </div>
        </div>
      </div>

      {/* Payment form */}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Card Holder Name</label>
          <input
            type="text"
            placeholder="Enter card holder name"
            value={cardHolderName}
            onChange={(e) => setCardHolderName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Card Number</label>
          <input
            type="text"
            placeholder="Enter card number"
            maxLength="19"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Expiry Date</label>
          <input
            type="text"
            placeholder="MM/YY"
            maxLength="5"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
          />
        </div>

        <button type="submit" className="btn">
          Save Payment Info
        </button>
      </form>
    </div>
  );
}

export default Payment;
