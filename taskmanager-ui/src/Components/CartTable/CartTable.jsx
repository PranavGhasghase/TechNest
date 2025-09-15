import React, { useContext, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTimes,
  faArrowLeft,
  faReceipt,
} from "@fortawesome/free-solid-svg-icons";
import { CartContext } from "../Store/Cart-Context";
import { Button } from "react-bootstrap";
import apiClient from "../../api/apiClient";

const CartTable = () => {
  const { cart, addToCart, removeFromCart } = useContext(CartContext);

  // Debugging: Warn if any cart item has null or undefined price or quantity
  useEffect(() => {
    cart.forEach((item, index) => {
      if (item.price == null || item.quantity == null) {
        console.warn(
          `Cart item at index ${index} has invalid price or quantity:`,
          item
        );
      }
    });
  }, [cart]);

  // Calculate subtotal safely handling null/undefined
  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 0),
        0
      ),
    [cart]
  );

  const handleMinus = (item) => {
    if (item.quantity === 1) {
      removeFromCart(item.productId);
    } else {
      addToCart(item, -1);
    }
  };

  const handlePlus = (item) => {
    addToCart(item, 1);
  };

  const handleClose = (productId) => {
    removeFromCart(productId);
  };

  const paymentStart = async (e) => {
    const amount = subtotal;
    console.log("Amount: ", amount);

    if (amount <= 0) {
      alert("Please add items to cart before checkout");
      return;
    }

    try {
      const response = await apiClient.post(
        "/create_order",
        {
          amount: amount,
          info: "order_request",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.status === "created") {
        const options = {
          key: "rzp_test_W9u8AfcvIenpWO", // Replace with your actual key
          amount: response.data.amount,
          currency: "INR",
          name: "Smart Contact Manager",
          description: "Payment for products",
          order_id: response.data.id,
          handler: function (response) {
            console.log("Payment successful:", response);
            alert(
              "Payment successful! Payment ID: " + response.razorpay_payment_id
            );
            // Add your success logic here (e.g., clear cart, redirect, etc.)
          },
          prefill: {
            name: "Customer Name",
            email: "customer@example.com",
            contact: "9000000000",
          },
          theme: {
            color: "#3399cc",
          },
        };

        const rzp = new window.Razorpay(options);

        rzp.on("payment.failed", function (response) {
          console.error("Payment failed:", response.error);
          alert(
            "Payment failed. Please try again. Error: " +
              response.error.description
          );
        });

        rzp.open();
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment initialization failed. Please try again.");
    }
  };

  return (
    <div className="container py-4 py-lg-5">
      <div className="row justify-content-center mb-4">
        <div className="col-12 text-center">
          <h1 className="display-5 fw-bold text-primary mb-3">
            <FontAwesomeIcon icon={faReceipt} className="me-2" />
            Your Shopping Cart
          </h1>
          <p className="lead text-muted">
            {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
          </p>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-5 my-5">
          <div className="display-1 text-muted mb-4">🛒</div>
          <h3 className="mb-4">Your cart feels lonely</h3>
          <Link to="/products" className="btn btn-primary btn-lg px-4 py-2">
            <FontAwesomeIcon icon={faArrowLeft} className="me-2" />
            Discover Products
          </Link>
        </div>
      ) : (
        <>
          <div className="row">
            <div className="col-lg-8">
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th className="ps-4 py-3 text-start">Product</th>
                          <th className="py-3 text-center">Quantity</th>
                          <th className="py-3 text-end">Price</th>
                          <th className="py-3 text-end">Total</th>
                          <th className="pe-4 py-3 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.map((item) => (
                          <tr key={item.productId}>
                            <td className="ps-4 fw-semibold text-start">
                              <div className="d-flex align-items-center">
                                {item.imageUrl && (
                                  <img
                                    src={item.imageUrl}
                                    alt={item.name}
                                    className="rounded me-3"
                                    width="60"
                                    height="60"
                                    style={{ objectFit: "contain" }}
                                  />
                                )}
                                <span>{item.name}</span>
                              </div>
                            </td>
                            <td>
                              <div className="d-flex justify-content-center">
                                <div className="btn-group" role="group">
                                  <button
                                    className="btn btn-outline-secondary btn-sm px-3"
                                    onClick={() => handleMinus(item)}
                                  >
                                    −
                                  </button>
                                  <span className="btn btn-light disabled px-3">
                                    {item.quantity ?? 0}
                                  </span>
                                  <button
                                    className="btn btn-outline-secondary btn-sm px-3"
                                    onClick={() => handlePlus(item)}
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            </td>
                            <td className="text-end">
                              ₹{(item.price ?? 0).toFixed(2)}
                            </td>
                            <td className="text-end fw-bold">
                              ₹
                              {(
                                (item.price ?? 0) * (item.quantity ?? 0)
                              ).toFixed(2)}
                            </td>
                            <td className="pe-4 text-center">
                              <button
                                className="btn btn-sm btn-outline-danger rounded-circle"
                                style={{ width: "32px", height: "32px" }}
                                onClick={() => handleClose(item.productId)}
                              >
                                <FontAwesomeIcon icon={faTimes} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div
                className="card shadow-sm border-primary sticky-top"
                style={{ top: "20px" }}
              >
                <div className="card-header bg-primary text-white py-3">
                  <h5 className="mb-0 fw-bold">
                    <FontAwesomeIcon icon={faReceipt} className="me-2" />
                    Order Summary
                  </h5>
                </div>
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Subtotal:</span>
                    <span className="fw-bold">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Shipping:</span>
                    <span className="fw-bold text-success">FREE</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Tax:</span>
                    <span className="fw-bold">Calculated at checkout</span>
                  </div>
                  <hr className="my-3" />
                  <div className="d-flex justify-content-between mb-4">
                    <span className="fw-bold fs-5">Estimated Total:</span>
                    <span className="fw-bold fs-5 text-primary">
                      ₹{subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="d-grid gap-3">
                    <Button
                      onClick={paymentStart}
                      className="btn btn-primary btn-lg py-3 fw-bold"
                    >
                      Proceed to Checkout
                    </Button>
                    <Link to="/home" className="btn btn-outline-primary py-3">
                      <FontAwesomeIcon icon={faArrowLeft} className="me-2" />
                      Continue Shopping
                    </Link>
                  </div>
                  <div className="mt-3 text-center small text-muted">
                    <i className="fas fa-lock me-2"></i>
                    Secure checkout
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartTable;
