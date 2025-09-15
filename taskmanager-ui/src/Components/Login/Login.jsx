import React from "react";
import { Container, Form, Button, Row, Col, Card } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faRightToBracket,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <Container className="my-5 login-container">
      <Row className="justify-content-center">
        <Col md={6} lg={4}>
          <Card className="border-0 shadow-sm login-card">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <FontAwesomeIcon
                  icon={faRightToBracket}
                  className="text-primary mb-3"
                  size="2x"
                />
                <h2>Login to TechNest</h2>
                <p className="text-muted">Access your account to continue</p>
              </div>

              <Form className="login-form">
                <Form.Group className="mb-3">
                  <Form.Label>
                    <FontAwesomeIcon icon={faUser} className="me-2" />
                    Username
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Your Username"
                    className="form-input"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>
                    <FontAwesomeIcon icon={faLock} className="me-2" />
                    Password
                  </Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Your Password"
                    className="form-input"
                    required
                    minLength={8}
                  />
                </Form.Group>

                <div className="d-grid mb-3">
                  <Button variant="primary" type="submit" className="login-btn">
                    Login
                  </Button>
                </div>

                <div className="text-center">
                  <Link
                    to="/forgot-password"
                    className="text-decoration-none text-muted small"
                  >
                    Forgot Password?
                  </Link>
                </div>
              </Form>

              <div className="text-center mt-4 pt-3 border-top">
                <p className="text-muted mb-0">Don't have an account?</p>
                <Link
                  to="/register"
                  className="text-decoration-none fw-bold text-primary"
                >
                  Create Account
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
