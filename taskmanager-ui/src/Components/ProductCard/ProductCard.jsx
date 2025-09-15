import React from "react";
import Price from "../Price/Price";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../Store/Cart-Context";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card h-100 border-0 shadow-sm" style={{ width: "18rem" }}>
      <Link
        to={`/products/${product.productId}`}
        state={{ product }}
        className="ratio ratio-1x1 bg-light position-relative overflow-hidden"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="img-fluid p-3 object-fit-contain"
        />
        {product.isNew && (
          <span className="badge bg-success position-absolute top-0 end-0 m-2 rounded-pill">
            NEW
          </span>
        )}
      </Link>

      <div className="card-body p-3 d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title fw-semibold mb-0 fs-6">{product.name}</h5>
          {product.rating && (
            <div className="d-flex align-items-center bg-light px-2 py-1 rounded-3 small">
              ⭐ {product.rating}
            </div>
          )}
        </div>

        <p className="card-text text-muted small mb-2">
          {typeof product.description === "string" &&
            product.description.split("<br />").map((line, i, arr) => (
              <React.Fragment key={i}>
                {line}
                {i < arr.length - 1 && <br />}
              </React.Fragment>
            ))}
        </p>

        <div className="d-flex justify-content-between align-items-center mt-auto">
          <Price currency="₹" price={product.price} />
          <button 
            className="btn btn-primary btn-sm rounded-2 px-3 py-1" 
            onClick={() => addToCart(product, 1)}
          >
            Add to Cart
          </button>
        </div>

        {product.freeShipping && (
          <div className="mt-2 text-success small">🚚 Free Shipping</div>
        )}
      </div>
    </div>
  );
}