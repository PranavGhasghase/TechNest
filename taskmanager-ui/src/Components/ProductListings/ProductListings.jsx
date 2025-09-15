import React from 'react';
import ProductCard from '../ProductCard/ProductCard';

export default function ProductListings({ products }) {
  return (
    <div className="container py-4">

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 justify-content-center">
        {products.length > 0 ? (
          products.map((product) => (
            <div key={product.productId} className="col d-flex justify-content-center">
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <div className="col-12 text-center">
            <p className="text-muted">No products found</p>
          </div>
        )}
      </div>
    </div>
  );
}