import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// SellerDashboard - seller can add and delete products
function SellerDashboard() {
  const navigate = useNavigate();

  // Check if user is logged in as seller; if not, redirect to login
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/');
    } else {
      const user = JSON.parse(storedUser);
      if (user.role !== 'seller') {
        navigate('/');
      }
    }
  }, [navigate]);

  // State for the add-product form
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // State to store the list of products from Local Storage
  const [products, setProducts] = useState([]);

  // Load products from Local Storage when the component mounts
  useEffect(() => {
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    }
  }, []);

  // Handle adding a new product
  const handleAddProduct = (e) => {
    e.preventDefault();

    // Simple validation
    if (!productName || !price || !category) {
      alert('Please fill in all required fields (Name, Price, Category).');
      return;
    }

    // Create a new product object with a unique ID (timestamp-based)
    const newProduct = {
      id: Date.now().toString(),
      name: productName,
      price: parseFloat(price).toFixed(2),
      category: category,
      imageUrl: imageUrl,
    };

    // Add to existing products array
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);

    // Save to Local Storage
    localStorage.setItem('products', JSON.stringify(updatedProducts));

    // Clear form fields
    setProductName('');
    setPrice('');
    setCategory('');
    setImageUrl('');
  };

  // Handle deleting a product by its ID
  const handleDeleteProduct = (productId) => {
    const filteredProducts = products.filter(
      (product) => product.id !== productId
    );
    setProducts(filteredProducts);
    localStorage.setItem('products', JSON.stringify(filteredProducts));
  };

  return (
    <div>
      {/* Add Product Form */}
      <div className="form-container">
        <h2>Add Product</h2>
        <form onSubmit={handleAddProduct}>
          <div className="form-group">
            <label>Product Name *</label>
            <input
              type="text"
              placeholder="Enter product name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Price *</label>
            <input
              type="number"
              step="0.01"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <input
              type="text"
              placeholder="Enter category (e.g. Electronics, Clothing)"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Image URL (optional)</label>
            <input
              type="text"
              placeholder="Enter image URL"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>

          <button type="submit" className="btn">
            Add Product
          </button>
        </form>
      </div>

      {/* Seller's Product List */}
      <div className="seller-product-list">
        <h3>Your Products ({products.length})</h3>

        {/* Conditional rendering: show message if no products */}
        {products.length === 0 ? (
          <p className="no-products">No products added yet.</p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="seller-product-item">
              <div className="seller-product-item-info">
                <h4>{product.name}</h4>
                <p>${product.price} - {product.category}</p>
              </div>
              <button
                className="btn btn-danger btn-small"
                onClick={() => handleDeleteProduct(product.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default SellerDashboard;
