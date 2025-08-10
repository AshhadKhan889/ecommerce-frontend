import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";
import ProductListingPage from "./pages/ProductListingPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import SearchResults from "./pages/SearchResults";
import Signup from "./pages/SignupPage";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import AddProductPage from "./pages/AddProductPage";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  if (isAuthenticated === null) return null;

  return (
    <Router>
      {isAuthenticated && <Navbar onLogout={handleLogout} />}

      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={<Login onAuth={() => setIsAuthenticated(true)} />}
        />
        <Route
          path="/signup"
          element={<Signup onAuth={() => setIsAuthenticated(true)} />}
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/products"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <ProductListingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/products/:id"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <ProductDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/search"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <SearchResults />
            </ProtectedRoute>
          }
        />

        {/* New Route for Add Product */}
        <Route
          path="/add-product"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <AddProductPage />
            </ProtectedRoute>
          }
        />

        {/* Catch All */}
        <Route
          path="*"
          element={
            isAuthenticated ? (
              <Navigate to="/" />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
