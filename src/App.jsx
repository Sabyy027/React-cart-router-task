import React, { useState, useEffect, useMemo } from 'react';
// Using HashRouter for compatibility with development environments.
// For a production build, you would typically use BrowserRouter.
import { HashRouter, Routes, Route, BrowserRouter } from 'react-router-dom';
import axios from 'axios';
import cartApi from './api/cartApi.js';

// Import the separated components
import Header from './components/Header.jsx';
import ProductListPage from './pages/ProductListPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cartUpdatingId, setCartUpdatingId] = useState(null);

  // Effect to fetch initial data (products from API and cart from mock API)
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch products and cart data in parallel for better performance
        const [productResponse, cartResponse] = await Promise.all([
            axios.get('https://fakestoreapi.com/products'),
            cartApi.get('/Cart').catch(err => {
                // If the cart API fails (e.g., empty), it's not a critical error.
                console.warn("Could not fetch cart, it might be new or empty.", err.message);
                return { data: [] }; // Return a default empty cart to prevent crashes
            })
        ]);

        setProducts(productResponse.data);
        setCart(cartResponse.data);
      } catch (e) {
        // This will catch critical errors, like the product API being down.
        setError("Failed to load product data. Please try again later.");
        console.error("Critical fetch error:", e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  // --- Cart Management Functions ---

  const handleAddToCart = async (product) => {
    setCartUpdatingId(product.id);
    try {
        const newItem = { 
            productId: product.id, 
            title: product.title, 
            price: product.price, 
            image: product.image, 
            quantity: 1 
        };
        const response = await cartApi.post('/Cart', newItem);
        setCart(prevCart => [...prevCart, response.data]);
    } catch (err) {
        setError("Could not add item to cart. Please try again.");
    } finally {
        setCartUpdatingId(null);
    }
  };

  const handleRemoveFromCart = async (cartItemId) => {
    const itemInCart = cart.find(i => i.id === cartItemId);
    const productId = itemInCart ? itemInCart.productId : null;
    setCartUpdatingId(productId);
    try {
        await cartApi.delete(`/Cart/${cartItemId}`);
        setCart(prevCart => prevCart.filter(item => item.id !== cartItemId));
    } catch (err) {
        setError("Could not remove item from cart. Please try again.");
    } finally {
        setCartUpdatingId(null);
    }
  };
  
  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    // If the new quantity is less than 1, remove the item completely.
    if (newQuantity < 1) { 
      handleRemoveFromCart(cartItemId); 
      return; 
    }
    setCartUpdatingId(cartItemId);
    try {
       const response = await cartApi.put(`/Cart/${cartItemId}`, { quantity: newQuantity });
       setCart(prevCart => prevCart.map(item => (item.id === cartItemId ? response.data : item)));
    } catch (err) {
       setError("Could not update item quantity. Please try again.");
    } finally {
        setCartUpdatingId(null);
    }
  };

  // Memoized value to calculate total cart items efficiently.
  const cartItemCount = useMemo(() => cart.reduce((count, item) => count + item.quantity, 0), [cart]);

  return (
    <BrowserRouter>
      <div className="bg-gray-50 min-h-screen font-sans">
        <Header cartItemCount={cartItemCount} />
        <main>
          <Routes>
            <Route 
              path="/" 
              element={
                <ProductListPage 
                  products={products} 
                  loading={loading} 
                  error={error} 
                />
              } 
            />
            <Route 
              path="/product/:id" 
              element={
                <ProductDetailPage 
                    cart={cart}
                    handleAddToCart={handleAddToCart}
                    handleRemoveFromCart={handleRemoveFromCart}
                    cartUpdatingId={cartUpdatingId}
                />
              } 
            />
            <Route 
              path="/cart" 
              element={
                <CartPage 
                  cart={cart} 
                  handleUpdateQuantity={handleUpdateQuantity} 
                  handleRemoveFromCart={handleRemoveFromCart} 
                  cartUpdatingId={cartUpdatingId} 
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}