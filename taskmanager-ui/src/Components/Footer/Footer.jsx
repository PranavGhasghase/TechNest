import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faEnvelope, 
  faPhone, 
  faMapMarkerAlt,
  faTags // Added this import
} from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faTwitter, faInstagram } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-4 pb-2 mt-5">
      <div className="container">
        <div className="row">
          {/* About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">
              <FontAwesomeIcon icon={faTags} className="me-2" />
              TechNest
            </h5>
            <p className="small">
              Upgrade your world with our wide range of cutting-edge electronics — smart, stylish, and built for every lifestyle!
            </p>
          </div>

          {/* Rest of your footer content remains the same */}
          {/* ... */}
        </div>
      </div>
    </footer>
  );
}