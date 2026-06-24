# MarketPlace

A simple React marketplace application for beginner developers. Users can log in as a Buyer or Seller. Sellers add products, Buyers browse, search, and filter products.

## Project Features

- **Login Page** - Choose role (Buyer/Seller), enter name and email
- **Seller Dashboard** - Add and delete products (stored in Local Storage)
- **Buyer Dashboard** - View all products with search and category filter
- **Product Details Page** - View full product info using React Router
- **Payment Page** - Demo payment form (saves to Local Storage only)
- **Navigation Bar** - Dynamic links based on user role

---

## Step-by-Step Instructions to Run

### Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

### Steps

1. **Navigate to the project folder**

```bash
cd MarketPlace
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the development server**

```bash
npm run dev
```

4. **Open in browser**

The terminal will show a URL (usually `http://localhost:5173`). Open it in your browser.

5. **Build for production (optional)**

```bash
npm run build
```

---

## Folder Structure

```
MarketPlace/
├── index.html              # Root HTML file
├── package.json            # Project dependencies and scripts
├── vite.config.js          # Vite bundler configuration
├── README.md               # This file
├── public/                 # Static files (empty for this project)
└── src/
    ├── main.jsx            # React entry point (renders App inside BrowserRouter)
    ├── App.jsx             # Main app component with all routes
    ├── styles/
    │   └── App.css         # All CSS styles
    ├── components/
    │   ├── Navbar.jsx      # Navigation bar
    │   ├── ProductCard.jsx # Product card for display
    │   └── SearchBar.jsx   # Search input and category filter
    └── pages/
        ├── Login.jsx            # Login page
        ├── SellerDashboard.jsx  # Seller dashboard (add/delete products)
        ├── BuyerDashboard.jsx   # Buyer dashboard (view/search/filter products)
        ├── ProductDetails.jsx   # Product details page
        └── Payment.jsx          # Demo payment page
```

---

## Explanation of Every File

### `index.html`
Root HTML file. Contains a `<div id="root">` where the React app mounts. Loads `src/main.jsx` as a module.

### `package.json`
Declares project metadata and dependencies: `react`, `react-dom`, `react-router-dom` (runtime), and `vite` with `@vitejs/plugin-react` (dev).

### `vite.config.js`
Configuration for Vite bundler. Uses the React plugin for JSX transformation.

### `src/main.jsx`
Entry point of the React application. Wraps the `<App />` component inside `<BrowserRouter>` (from React Router) so routing works across the entire app.

### `src/App.jsx`
Root component. Renders the `<Navbar />` and defines all routes using `<Routes>` and `<Route>` from React Router. Routes: `/` (Login), `/seller` (SellerDashboard), `/products` (BuyerDashboard), `/product/:productId` (ProductDetails), `/payment` (Payment). Unknown routes redirect to `/`.

### `src/styles/App.css`
All CSS styles in one file. Covers reset, navbar, forms, product cards, grid layout, payment card preview, and responsive design.

### `src/components/Navbar.jsx`
Displays brand name, navigation links (conditional on user role), and logout button. Reads user from Local Storage on mount and listens for login/logout events to update without page reload.

### `src/components/ProductCard.jsx`
Receives a `product` object as a prop. Renders image (or placeholder), name, price, category, and a "View Details" link pointing to `/product/:id`.

### `src/components/SearchBar.jsx`
Receives search/filter state and setter functions as props. Renders a text input for search and a `<select>` dropdown for category filtering. Categories are passed as an array prop.

### `src/pages/Login.jsx`
Role selection (Buyer/Seller toggle buttons) plus name and email form. On submit, saves `{ name, email, role }` to Local Storage and redirects to the appropriate dashboard.

### `src/pages/SellerDashboard.jsx`
Form to add products (name, price, category, image URL). Products are stored in Local Storage as an array. Lists all added products with a delete button for each. Redirects non-sellers to login.

### `src/pages/BuyerDashboard.jsx`
Loads products from Local Storage. Renders a `<SearchBar />` and a grid of `<ProductCard />` components. Filters products by search text and selected category. Redirects non-buyers to login.

### `src/pages/ProductDetails.jsx`
Uses `useParams()` to read `productId` from the URL. Finds the product from Local Storage and displays full details (image, name, price, category, ID). Shows "Product Not Found" if missing.

### `src/pages/Payment.jsx`
Demo payment form with card holder name, card number, and expiry date. Includes a live card preview. Saves data to Local Storage. No real payment processing. Accessible only to buyers.

---

## Where React Concepts Are Used

### `useState` (State Management)

| File | Usage |
|------|-------|
| `Navbar.jsx` | `user` state to track logged-in user |
| `Login.jsx` | `role`, `name`, `email` for form inputs |
| `SellerDashboard.jsx` | `productName`, `price`, `category`, `imageUrl` for form; `products` for product list |
| `BuyerDashboard.jsx` | `products`, `searchText`, `selectedCategory` |
| `ProductDetails.jsx` | `product` state for loaded product data |
| `Payment.jsx` | `cardHolderName`, `cardNumber`, `expiryDate` for form fields |

### `useEffect` (Side Effects)

| File | Usage |
|------|-------|
| `Navbar.jsx` | Load user from Local Storage on mount; listen for storage/custom events |
| `SellerDashboard.jsx` | Check user role on mount (redirect if not seller); load products from Local Storage |
| `BuyerDashboard.jsx` | Check user role on mount (redirect if not buyer); load products from Local Storage |
| `ProductDetails.jsx` | Check login and load product from Local Storage when `productId` changes |
| `Payment.jsx` | Check user role on mount; load saved payment data from Local Storage |

### Props

| File | Props Received |
|------|----------------|
| `ProductCard.jsx` | `product` (object with id, name, price, category, imageUrl) |
| `SearchBar.jsx` | `searchText`, `onSearchChange`, `selectedCategory`, `onCategoryChange`, `categories` |

Props are also used implicitly: functions like `setSearchText` and `setSelectedCategory` are passed from `BuyerDashboard` to `SearchBar`.

### React Router

| File | Router Feature |
|------|----------------|
| `main.jsx` | `<BrowserRouter>` wraps the entire app |
| `App.jsx` | `<Routes>`, `<Route>`, `<Navigate>` for defining routes and redirects |
| `Navbar.jsx` | `<Link>` for navigation; `useNavigate()` for programmatic redirect on logout |
| `Login.jsx` | `useNavigate()` to redirect after login |
| `ProductCard.jsx` | `<Link to={/product/${product.id}}>` for navigation to details |
| `SellerDashboard.jsx` | `useNavigate()` for role-based redirect |
| `BuyerDashboard.jsx` | `useNavigate()` for role-based redirect |
| `ProductDetails.jsx` | `useParams()` to read URL parameter `productId`; `useNavigate()` for redirect; `<Link>` for back button |
| `Payment.jsx` | `useNavigate()` for role-based redirect |

### Local Storage

| File | Key | Usage |
|------|-----|-------|
| `Login.jsx` | `user` | Save `{ name, email, role }` on login |
| `Navbar.jsx` | `user` | Read user to display name/role and show correct links |
| `SellerDashboard.jsx` | `products` | Save product array after add/delete; load on mount |
| `BuyerDashboard.jsx` | `products` | Load products to display |
| `ProductDetails.jsx` | `products` | Load products to find specific product by ID |
| `Payment.jsx` | `payment` | Save/load `{ cardHolderName, cardNumber, expiryDate }` |
| All pages | `user` | Read to check role and redirect unauthorized users |

---

## Interview Questions & Answers

### Basic React Questions

**Q1: What is the difference between props and state?**

**A:** Props (short for properties) are read-only data passed from a parent component to a child component. The child cannot modify props. State is data that is managed within a component and can be changed using `setState` or the `useState` hook. In this project, `ProductCard` receives `product` as a prop and displays it. `SellerDashboard` uses state (`products`, `productName`, etc.) to manage form inputs and the product list.

**Q2: What is `useState` and how does it work?**

**A:** `useState` is a React hook that lets you add state to functional components. It returns an array with two elements: the current state value and a function to update it. When the update function is called, React re-renders the component with the new value. For example, in `Login.jsx`: `const [role, setRole] = useState('buyer')` creates a state variable `role` initialized to `'buyer'`, and `setRole` is used to change it when the user clicks a role button.

**Q3: What is `useEffect` and when would you use it?**

**A:** `useEffect` is a React hook that runs side effects after the component renders. It's used for things like fetching data, updating the DOM, or interacting with browser APIs (like Local Storage). It takes a callback function and an optional dependency array. The effect runs when the component mounts and whenever any value in the dependency array changes. In this project, `useEffect` is used to load data from Local Storage when a page loads (e.g., loading products in `SellerDashboard`) and to check user authentication (e.g., redirecting if not logged in).

**Q4: What is the purpose of the dependency array in `useEffect`?**

**A:** The dependency array tells React when to re-run the effect. If the array is empty `[]`, the effect runs only once after the initial render (like `componentDidMount`). If it contains variables, the effect runs whenever those variables change. If no array is provided, the effect runs after every render. In `ProductDetails.jsx`, `[productId, navigate]` is the dependency array, so the effect re-runs when the URL's product ID changes.

**Q5: What is conditional rendering in React?**

**A:** Conditional rendering means showing different UI based on conditions, using JavaScript operators like `if`, `&&`, or ternary expressions. In this project, `SellerDashboard` shows "No products added yet." when the products array is empty, and shows the product list when there are products. The `Navbar` shows different links depending on whether the user is a buyer, seller, or not logged in.

### React Router Questions

**Q6: How does React Router work?**

**A:** React Router enables navigation between different components without reloading the page. It uses `<BrowserRouter>` to wrap the app, `<Routes>` and `<Route>` to define URL-to-component mappings, `<Link>` for navigation (instead of `<a>` tags), and hooks like `useNavigate()` (programmatic navigation) and `useParams()` (read URL parameters). In this project, clicking "View Details" on a product navigates to `/product/123` and `ProductDetails.jsx` uses `useParams()` to read `123` and display the matching product.

**Q7: What is the difference between `<Link>` and `useNavigate()`?**

**A:** `<Link>` is a component used for declarative navigation (like clicking a hyperlink). `useNavigate()` is a hook that allows programmatic navigation (redirecting after an action). In this project, `ProductCard` uses `<Link>` to create a clickable "View Details" link. `Login.jsx` uses `useNavigate()` to redirect the user after they submit the login form.

### Local Storage Questions

**Q8: What is Local Storage and how is it different from state?**

**A:** Local Storage is a browser API that stores data as key-value pairs (strings only) and persists even after the browser is closed. React state is temporary and exists only while the component is mounted. In this project, products are saved to Local Storage so they persist across page reloads, and they are loaded into React state using `useState` when the component mounts.

**Q9: Why do we use `JSON.stringify` and `JSON.parse` with Local Storage?**

**A:** Local Storage can only store strings. `JSON.stringify` converts a JavaScript object/array into a JSON string before saving. `JSON.parse` converts the JSON string back into a JavaScript object/array when reading. For example, in `SellerDashboard`: `localStorage.setItem('products', JSON.stringify(updatedProducts))` and `setProducts(JSON.parse(storedProducts))`.

### Project-Specific Questions

**Q10: How does the search feature work in this project?**

**A:** The search feature works by maintaining a `searchText` state in `BuyerDashboard`. When the user types in the search input (in `SearchBar`), the `onSearchChange` callback updates `searchText`. The `filteredProducts` array is computed by filtering the full products array: each product's name is compared (case-insensitively) against `searchText`. Only matching products are rendered. The same approach is used for category filtering.

**Q11: How is user authentication handled without a backend?**

**A:** Authentication is simulated using Local Storage. When the user logs in, their name, email, and role are saved to Local Storage. Each protected page (SellerDashboard, BuyerDashboard, Payment, ProductDetails) checks for the user data in Local Storage on mount using `useEffect`. If the user is not found or has the wrong role, they are redirected to the login page. This is a client-only simulation and is not secure for real applications.

**Q12: How does the Navbar know which links to show?**

**A:** The Navbar reads the `user` object from Local Storage when it mounts (using `useEffect`). It also listens for a custom `userLogin` event dispatched when the user logs in or out. Based on `user.role`, it conditionally renders links: buyers see "Products" and "Payment", sellers see "Seller Dashboard". If no user is logged in, only "Home" and "Login" are shown.

**Q13: How are product IDs generated?**

**A:** Product IDs are generated using `Date.now().toString()` when a seller adds a product. This creates a unique timestamp-based string (e.g., `"1712345678901"`). While not suitable for production (timestamps can collide), it is simple and works well for this demo project.

**Q14: What happens when a buyer visits the seller dashboard or vice versa?**

**A:** Each dashboard page has a `useEffect` that checks the user's role from Local Storage. If a buyer tries to visit `/seller`, they are redirected to `/` (login page). Similarly, a seller trying to visit `/products` or `/payment` is redirected to login. This is checked whenever the component mounts.

**Q15: How does the category filter populate its options?**

**A:** In `BuyerDashboard`, the line `const categories = [...new Set(products.map((product) => product.category))]` extracts unique category values from all products. `new Set()` removes duplicates, and the spread operator `...` converts it back to an array. This array is passed to `SearchBar` as the `categories` prop, which renders an `<option>` for each category.
