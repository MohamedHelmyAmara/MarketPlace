// SearchBar component - receives search and filter values as props
// and calls parent functions when the user types or selects a category
function SearchBar({ searchText, onSearchChange, selectedCategory, onCategoryChange, categories }) {
  return (
    <div className="search-filter-bar">
      {/* Search input - updates parent state on every keystroke */}
      <input
        type="text"
        placeholder="Search products by name..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* Category filter dropdown */}
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">All Categories</option>
        {/* Dynamically render category options from the categories array prop */}
        {categories.map((category, index) => (
          <option key={index} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchBar;
