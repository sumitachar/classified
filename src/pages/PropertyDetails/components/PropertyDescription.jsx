import React, { useState, useRef } from "react";
import "../property.css";
import { BASE_URL } from "../../../utils/constants";

const PropertyDescription = ({ property }) => {
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const hideTimeoutRef = useRef(null);

  const formatPrice = (price) => {
    if (!price) return "N/A";
    return new Intl.NumberFormat("en-IN").format(price);
  };

  const propertyUrl = `https://reactclassified.royaldreamhouse.com/property/${
    property?.amenity?.property_id || "property"
  }`;

  const handleCopy = () => {
    navigator.clipboard.writeText(propertyUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareButtons = [
    {
      name: "Facebook",
      icon: "fab fa-facebook",
      color: "#1877F2",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        propertyUrl
      )}`,
    },
    {
      name: "WhatsApp",
      icon: "fab fa-whatsapp",
      color: "#25D366",
      href: `https://wa.me/?text=${encodeURIComponent(propertyUrl)}`,
    },
    {
      name: "Email",
      icon: "fas fa-envelope",
      color: "#EA4335",
      href: `mailto:?subject=Check out this property&body=I thought you might like this: ${propertyUrl}`,
    },
    {
      name: "Copy Link",
      icon: copied ? "fas fa-check" : "fas fa-link",
      color: copied ? "#28a745" : "#6c757d",
      onClick: handleCopy,
    },
  ];

  // Hover handlers with small delay
  const handleMouseEnter = () => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    setShowShare(true);
  };

  const handleMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => setShowShare(false), 200);
  };

 

  return (
    <div className="col-lg-5">
      <div className="property-info-card border-0 rounded-3 mb-4">
        <div className="card-body p-4">
          {/* Header Section */}
          <div className="d-flex justify-content-between align-items-start mb-3 PropertyDescription">
            <div>
              {property?.profiles?.developer_owner?.company_name && (
                <div className="mb-2">
                  <span className="text-secondary fw-semibold developer-by">
                    By{" "}
                    <span className="text-dark">
                      {property?.profiles?.developer_owner?.company_name}
                    </span>
                  </span>
                  <h1 className="property-title mb-1">
                    {property.profiles?.project_name
                      ?.split("_")
                      .map(
                        (word) => word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(" ")}
                  </h1>
                  <div className="d-inline-block">
                    <h3 className="price-heading d-inline me-2 mb-0">
                      <span>
                        ₹{formatPrice(property.detail?.property_price)} /-
                      </span>{" "}
                      Crores Onwards
                    </h3>
                    {property.detail?.price_per_sqft && (
                      <small className="text-muted d-inline">
                        ₹{formatPrice(property.detail.price_per_sqft)} per sq.ft
                      </small>
                    )}
                  </div>
                </div>
              )}
              <div className="mb-2">
                <h1 className="property-title h5 mb-1">
                  <i className="fas fa-map-marker-alt me-2"></i>
                  {property.locations?.locality}, {property.locations?.city}
                </h1>
                <small className="text-muted">
                  {property.locations?.sub_locality},{" "}
                  {property.locations?.project},
                  {property.locations?.located_inside},{" "}
                  {property.locations?.zone_type}
                </small>
              </div>
            </div>

            <div className="text-end">
              <div className="mb-2">
                <span className="badge me-2">
                  {property.property_type} {property.category}
                </span>
              </div>
              <div>
                <img
                  src={`${BASE_URL}${property?.profiles?.developer_owner?.logo}`}
                  alt="logo"
                  className="me-2"
                  style={{ width: "60px", height: "40px" }}
                />
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="property-highlights mb-4">
            <div className="row g-2">
              <div className="col-6 col-md-4">
                <div className="highlight-item p-2 text-center rounded-2">
                  <div className="icon mb-1">
                    <i className="fas fa-bed fa-lg"></i>
                  </div>
                  <div className="text">
                    <small className="d-block text-muted">Bedrooms</small>
                    <strong>{property.profiles?.bedrooms || "N/A"} BHK</strong>
                  </div>
                </div>
              </div>

              <div className="col-6 col-md-4">
                <div className="highlight-item p-2 text-center rounded-2 ">
                  <div className="icon text-primary mb-1">
                    <i className="fas fa-ruler-combined fa-lg"></i>
                  </div>
                  <div className="text">
                    <small className="d-block text-muted">Carpet Area</small>
                    <strong>
                      {property.profiles?.carpet_area || "N/A"}{" "}
                      {property.profiles?.carpet_unit}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="col-6 col-md-4">
                <div className="highlight-item p-2 text-center rounded-2 ">
                  <div className="icon text-primary mb-1">
                    <i className="fas fa-building fa-lg"></i>
                  </div>
                  <div className="text">
                    <small className="d-block text-muted">Built-up</small>
                    <strong>
                      {property.profiles?.builtup_area || "N/A"}{" "}
                      {property.profiles?.builtup_unit}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="col-6 col-md-4">
                <div className="highlight-item p-2 text-center rounded-2 ">
                  <div className="icon text-primary mb-1">
                    <i className="fas fa-layer-group fa-lg"></i>
                  </div>
                  <div className="text">
                    <small className="d-block text-muted">Floor</small>
                    <strong>
                      {property.profiles?.property_floor || "N/A"}/
                      {property.profiles?.total_floors || "N/A"}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="col-6 col-md-4">
                <div className="highlight-item p-2 text-center rounded-2 ">
                  <div className="icon text-primary mb-1">
                    <i className="fas fa-calendar-alt fa-lg"></i>
                  </div>
                  <div className="text">
                    <small className="d-block text-muted">Age</small>
                    <strong>{property.profiles?.age || "N/A"} years</strong>
                  </div>
                </div>
              </div>

              <div className="col-6 col-md-4">
                <div className="highlight-item p-2 text-center rounded-2 ">
                  <div className="icon text-primary mb-1">
                    <i className="fas fa-compass fa-lg"></i>
                  </div>
                  <div className="text">
                    <small className="d-block text-muted">Facing</small>
                    <strong>
                      {property.amenity?.property_facing || "N/A"}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="property-details mb-4">
            <h5 className="section-title mb-3">Details</h5>
            <div className="row">
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <strong>Status:</strong>{" "}
                    {property.profiles?.availability?.replace(/_/g, " ") ||
                      "N/A"}
                  </li>
                  <li className="mb-2">
                    <strong>Ownership:</strong>{" "}
                    {property.detail?.ownership || "N/A"}
                  </li>
                  <li className="mb-2">
                    <strong>Transaction:</strong>{" "}
                    {property.detail?.transaction_type || "N/A"}
                  </li>
                </ul>
              </div>
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <strong>Maintenance:</strong> ₹
                    {property.detail?.maintenance || "0"}{" "}
                    {property.detail?.maintenance_days}
                  </li>
                  <li className="mb-2">
                    <strong>Bathrooms:</strong>{" "}
                    {property.profiles?.bathrooms || "N/A"}
                  </li>
                  <li className="mb-2">
                    <strong>Balconies:</strong>{" "}
                    {property.profiles?.balconies || "N/A"}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-flex gap-2 position-relative">
            {/* Contact Button */}
            <a
              href="tel:+916289933153"
              className=" website-button d-flex align-items-center px-3 py-2 rounded-pill shadow-sm"
              style={{ textDecoration: "none" }}
            >
              <i className="fas fa-phone-alt me-2"></i> Contact Owner
            </a>

            {/* Share Dropdown */}
            <div
              className="share-dropdown position-relative"
              style={{ display: "inline-block" }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Share Button */}
              <button
                className="website-button rounded-pill d-flex align-items-center px-3 py-2 shadow-sm position-relative"
                style={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "#fff",
                  border: "none",
                  transition: "all 0.3s ease",
                  zIndex: 1001,
                }}
              >
                <i className="fas fa-share-alt me-2"></i> Share
              </button>

              {/* Share Options */}
              {showShare && (
                <div
                  className="share-options position-absolute animate__animated animate__fadeIn"
                  style={{
                    zIndex: 1002,
                    top: "100%",
                    left: 0,
                    marginTop: "5px",
                    pointerEvents: "auto",
                    whiteSpace: "nowrap",
                  }}
                >
                  <div className="d-flex align-items-center gap-2">
                    {shareButtons.map((button, index) => (
                      <div key={index} className="text-center">
                        {console.log("Rendering button:", button.href)}
                        {button.href ? (
                          <a
                            href={button.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="share-icon-circle d-flex align-items-center justify-content-center rounded-circle"
                            style={{
                              width: "40px",
                              height: "40px",
                              background:
                                "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                              border: `1px solid ${button.color}30`,
                              color: button.color,
                              fontSize: "1.2rem",
                              transition: "all 0.3s ease",
                              textDecoration: "none",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = `${button.color}15`;
                              e.currentTarget.style.transform = "scale(1.1)";
                              e.currentTarget.style.boxShadow = `0 2px 10px ${button.color}40`;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background =
                                "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)";
                              e.currentTarget.style.transform = "scale(1)";
                              e.currentTarget.style.boxShadow = "none";
                            }}
                            title={button.name}
                          >
                            <i className={button.icon}></i>
                          </a>
                        ) : (
                          <button
                            onClick={button.onClick}
                            className="share-icon-circle d-flex align-items-center justify-content-center rounded-circle border-0"
                            style={{
                              width: "40px",
                              height: "40px",
                              background:
                                "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                              border: `1px solid ${button.color}30`,
                              color: button.color,
                              fontSize: "1.2rem",
                              transition: "all 0.3s ease",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = `${button.color}15`;
                              e.currentTarget.style.transform = "scale(1.1)";
                              e.currentTarget.style.boxShadow = `0 2px 10px ${button.color}40`;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background =
                                "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)";
                              e.currentTarget.style.transform = "scale(1)";
                              e.currentTarget.style.boxShadow = "none";
                            }}
                            title={button.name}
                          >
                            <i className={button.icon}></i>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDescription;
