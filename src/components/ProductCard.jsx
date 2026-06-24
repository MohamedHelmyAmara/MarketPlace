import { Link } from 'react-router-dom';

// ProductCard component - receives a product object as a prop and displays it
function ProductCard({ product }) {
  return (
    <div className="product-card">
      {/* Show product image or a placeholder if no image URL provided */}
      {product.imageUrl ? (
        <img
          className="product-card-image"
          src={product.imageUrl}
          alt={product.name}
        />
      ) : (
        <div className="product-card-image-placeholder">No Image</div>
      )}

      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p className="product-card-price">${product.price}</p>
        <p className="product-card-category">{product.category}</p>
        {/* Link to product details page using the product's unique ID */}
        <Link to={`/product/${product.id}`}>View Details</Link>
      </div>
    </div>
  );
}

export default ProductCard;
