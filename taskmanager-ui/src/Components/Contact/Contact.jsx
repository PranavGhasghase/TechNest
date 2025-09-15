import React, { useState } from "react";
import { Container, Form, Button, Row, Col, Card } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPaperPlane,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import apiClient from "../../api/apiClient";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNumber: "",
    message: "",
  });

  const handleInput = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (e) => {
    // First prevent default behavior
    e.preventDefault();

    // Then stop event propagation just in case
    e.stopPropagation();

    try {
      const response = await apiClient.post("/contacts", formData);

      if (response) {
        alert("Message sent successfully!");
        // Reset form
        setFormData({
          name: "",
          email: "",
          mobileNumber: "",
          message: "",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <h2 className="text-center mb-4">
                <FontAwesomeIcon
                  icon={faPaperPlane}
                  className="me-2 text-primary"
                />
                Contact Us
              </h2>

              <p className="text-center mb-4">
                We'd love to hear from you! Reach out for questions, feedback,
                or suggestions.
              </p>

              {/* Form container */}
              <div>
                {/* Name Field */}
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    required
                    onChange={handleInput}
                    value={formData.name}
                  />
                </Form.Group>

                {/* Email and Mobile Number in a row */}
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        name="email"
                        type="email"
                        placeholder="Your Email"
                        required
                        onChange={handleInput}
                        value={formData.email}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Mobile Number</Form.Label>
                      <Form.Control
                        name="mobileNumber"
                        type="tel"
                        placeholder="Your Mobile Number"
                        onChange={handleInput}
                        value={formData.mobileNumber}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                {/* Message Field */}
                <Form.Group className="mb-4">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    name="message"
                    as="textarea"
                    rows={4}
                    placeholder="Your Message"
                    required
                    onChange={handleInput}
                    value={formData.message}
                  />
                </Form.Group>

                {/* Submit Button */}
                <div className="d-grid">
                  <Button variant="primary" size="lg" onClick={handleSubmit}>
                    Submit
                  </Button>
                </div>
              </div>

              <hr className="my-4" />

              {/* Contact Information */}
              <div className="text-center">
                <h5 className="mb-3">Other Ways to Reach Us</h5>
                <div className="d-flex justify-content-center gap-4">
                  <a
                    href="mailto:contact@technest.com"
                    className="text-decoration-none"
                  >
                    <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                    contact@technest.com
                  </a>
                  <a href="tel:+1234567890" className="text-decoration-none">
                    <FontAwesomeIcon icon={faPhone} className="me-2" />
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
