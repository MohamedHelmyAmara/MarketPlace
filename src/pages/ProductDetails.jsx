import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

// ProductDetails - shows full information about a single product
function ProductDetails() {
  const navigate = useNavigate();

  // Get the product ID from the URL using useParams hook (React Router)
  const { productId } = useParams();

  // State to hold the product data
  const [product, setProduct] = useState(null);

  // Check if user is logged in and load the product data
  useEffect(() => {
    // Redirect to login if no user is logged in
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/');
      return;
    }

    // Read products from Local Storage and find the one matching the URL ID
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      const allProducts = JSON.parse(storedProducts);
      const foundProduct = allProducts.find((p) => p.id === productId);
      setProduct(foundProduct || null);
    }
  }, [productId, navigate]);

  // If product not found, show a message
  if (product === null) {
    return (
      <div className="login-message">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist.</p>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-details">
      {/* Product image with fallback placeholder */}
      {product.imageUrl ? (
        <img
          className="product-details-image"
          src={product.imageUrl}
          alt={product.name}
        />
      ) : (
        <div className="product-details-image-placeholder">No Image Available</div>
      )}

      <div className="product-details-body">
        <h2>{product.name}</h2>
        <p className="product-details-price">${product.price}</p>
        <span className="product-details-category">{product.category}</span>
        <p style={{ marginTop: '15px', color: '#555' }}>Product ID: {product.id}</p>

        {/* Link to go back to the products listing */}
        <Link to="/products" className="back-link">
          &larr; Back to Products
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;
