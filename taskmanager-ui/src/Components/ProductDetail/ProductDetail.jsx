import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faShoppingCart,
  faShoppingBasket,
} from "@fortawesome/free-solid-svg-icons";
import { CartContext } from "../Store/Cart-Context";

export default function ProductDetail() {
  const params = useParams();
  const location = useLocation();
  const product = location.state?.product;

  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);

  const {addToCart} =useContext(CartContext)

  const handleAddToCart=()=>{
    addToCart(product,quantity)
  }

  return (
    <div className="container py-5">
      <div className="row g-5 align-items-center">
        {/* Product Image */}
        <div className="col-md-6 text-center">
          <div
            className="p-3 rounded"
            style={{  borderRadius: "20px" }}
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              className="img-fluid"
              style={{ maxHeight: "400px", objectFit: "contain" }}
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="col-md-6">
          <Link
            to="/home"
            className="text-decoration-none text-muted small mb-2 d-inline-block"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="me-2" />
            Back To All Products
          </Link>

          <h2 className="fw-bold text-dark mt-3">{product.name}</h2>
          <p className="text-muted fs-5">{product.description}</p>
          <h4 className="text-primary fw-bold">₹{product.price}</h4>

          {/* Quantity Selector */}
          <div className="mt-3 mb-4">
            <label htmlFor="qty" className="form-label fw-medium me-2">
              Qty:
            </label>
            <input
              type="number"
              id="qty"
              className="form-control d-inline-block"
              value={quantity}
              min={1}
              style={{ width: "80px" }}
              onChange={(e) =>
                setQuantity(Math.max(1, parseInt(e.target.value)))
              }
            />
          </div>

          {/* Buttons */}
          <div className="d-grid gap-2">
            <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
              Add to Cart{" "}
              <FontAwesomeIcon icon={faShoppingCart} className="ms-2" />
            </button>
            <button
              className="btn btn-outline-primary btn-lg"
              onClick={() => navigate("/cart")}
            >
              View Cart{" "}
              <FontAwesomeIcon icon={faShoppingBasket} className="ms-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
