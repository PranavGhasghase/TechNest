import React, { useContext } from "react";
import { Container, Button, Card, Row, Col } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import emptyCartImage from "../../assets/util/emptycart.png"; 
import "./cart.css";
import { CartContext } from "../Store/Cart-Context";
import { useMemo } from "react";
import CartTable from "../CartTable/CartTable";



export default function Cart() {
  const navigate = useNavigate();

  const { cart } = useContext(CartContext);

  const isCartEmpty=useMemo(()=>cart.length===0,[cart.length])

  const handleContinueShopping = () => {
    navigate("/home");
  };

  return (
    <div>
      {!isCartEmpty?(<CartTable/>):(<Container className="my-5 cart-container">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="border-0 shadow-sm cart-card">
            <Card.Body className="p-4 text-center">
              <div className="mb-4">
                <img
                  src={emptyCartImage}
                  alt="Empty Cart"
                  className="emptycart"
                />
              </div>

              <Button
                variant="primary"
                onClick={handleContinueShopping}
                className="continue-btn"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="me-2" />
                Back to Products
              </Button>

              <div className="mt-4 pt-3 border-top">
                <p className="text-muted mb-2">Already have an account?</p>
                <Link 
                  to="/login" 
                  className="text-decoration-none fw-bold text-primary"
                >
                  Login to view saved items
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>)}
    </div>
  );
}