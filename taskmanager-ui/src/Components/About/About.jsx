import React from "react";
import { Container, Row, Col, Card } from 'react-bootstrap';


export default function About() {
  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <h1 className="text-center mb-4">About TechNest</h1>
              
              <section className="mb-4">
                <h2>Our Mission</h2>
                <p className="lead">
                  At TechNest, we believe technology should be accessible, intuitive, and transformative. 
                  Our mission is to curate cutting-edge electronics that empower your lifestyle.
                </p>
              </section>

              <section className="mb-4">
                <h2>Why Choose Us?</h2>
                <Row>
                  <Col md={6} className="mb-3">
                    <div className="p-3 bg-light rounded">
                      <h5>🛠️ Quality Assurance</h5>
                      <p>Every product undergoes rigorous testing to meet industry standards.</p>
                    </div>
                  </Col>
                  <Col md={6} className="mb-3">
                    <div className="p-3 bg-light rounded">
                      <h5>🚀 Fast Shipping</h5>
                      <p>Get your orders delivered within 2-3 business days.</p>
                    </div>
                  </Col>
                  <Col md={6} className="mb-3">
                    <div className="p-3 bg-light rounded">
                      <h5>💡 Expert Support</h5>
                      <p>24/7 customer service to resolve your queries.</p>
                    </div>
                  </Col>
                  <Col md={6} className="mb-3">
                    <div className="p-3 bg-light rounded">
                      <h5>🔄 Easy Returns</h5>
                      <p>30-day hassle-free return policy.</p>
                    </div>
                  </Col>
                </Row>
              </section>

              <section>
                <h2>Our Story</h2>
                <p>
                  Founded in 2025, TechNest started as a small team of tech enthusiasts in a garage. 
                  Today, we're a trusted name in electronics, serving thousands of customers worldwide. 
                  Our journey reflects our commitment to innovation and customer satisfaction.
                </p>
              </section>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
