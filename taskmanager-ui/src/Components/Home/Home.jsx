import React, { useEffect, useState } from "react";
import ProductListings from "../ProductListings/ProductListings";
import apiClient from "../../api/apiClient";

export const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
    console.log(products);
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/products");

      console.log(response);

      setProducts(response.data);
      console.log("response",response)
      // console.log("response",response.config)
      // console.log("Product Data",response.data)
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to fetch products. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100">
        <span className="fs-4 fw-semibold">Loading products...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100">
        <span className="fs-4 text-danger">Error: {error}</span>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold">The Smart Way to Shop Tech</h2>
        <p className="text-muted lead">
          Upgrade your world with our wide range of cutting-edge electronics —
          smart, stylish, and built for every lifestyle!
        </p>
      </div>
      <ProductListings products={products} />
    </div>
  );
};
