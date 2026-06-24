import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

// BuyerDashboard - displays all products with search and filter functionality
function BuyerDashboard() {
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

  // State for all products loaded from Local Storage
  const [products, setProducts] = useState([]);

  // State for search text and selected category filter
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Load products from Local Storage when component mounts
  useEffect(() => {
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    }
  }, []);

  // Extract unique categories from products for the filter dropdown
  const categories = [...new Set(products.map((product) => product.category))];

  // Filter products based on search text and selected category
  const filteredProducts = products.filter((product) => {
    // Search filter: match product name (case-insensitive)
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    // Category filter: match selected category (if none selected, show all)
    const matchesCategory =
      selectedCategory === '' || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="products-header">
        <h2>All Products</h2>
        <span>{filteredProducts.length} product(s) found</span>
      </div>

      {/* Search and Filter Bar component - receives props for search/filter state and setters */}
      <SearchBar
        searchText={searchText}
        onSearchChange={setSearchText}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
      />

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <p className="no-products">
          {products.length === 0
            ? 'No products available. Ask a seller to add products!'
            : 'No products match your search/filter.'}
        </p>
      ) : (
        <div className="product-grid">
          {/* map() through filtered products and render a ProductCard for each */}
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BuyerDashboard;
