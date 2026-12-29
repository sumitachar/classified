import React from "react";
import "../property.css";
import { FaDownload } from "react-icons/fa";
import {
  FaLayerGroup, // Flooring
  FaTools, // Fittings
  FaBorderAll, // Walls
} from "react-icons/fa";
import { BASE_URL } from "../../../utils/constants";

const Specification = ({ property }) => {
  // Extract brochure path
  const brochurePath =
    property?.medias
      ?.filter((media) => media.file_type === "brochure")
      .map((media) => media.file_path) || [];

  // Safely parse "why_choose_us"
  let featuresList = [];
  try {
    if (property?.why_choose_us) {
      featuresList = JSON.parse(property.why_choose_us);
    }
  } catch (error) {
    console.error("Error parsing why_choose_us:", error);
  }

  // Dynamically create specs object from specifications array
  const specs = property?.specifications?.reduce((acc, item) => {
    const { title } = item;
    if (!acc[title]) {
      acc[title] = [];
    }
    acc[title].push(item);
    return acc;
  }, {}) || {};

  // Format project name
  const formattedProjectName = property?.profiles?.project_name
    ?.split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  // Map specification titles to icons
  const iconMap = {
    flooring: FaLayerGroup,
    fittings: FaTools,
    walls: FaBorderAll,
  };

  return (
    <div className="specification-wrapper">
      <div className="specification-container">
        <div className="spec-header text-center">
          <h6 className="spec-subtitle">F I N I S H I N G</h6>
          <h2 className="spec-title">
            Specification
            <span className="spec-title_after"></span>
          </h2>
        </div>

        {/* Specifications Sections */}
        <div className="spec-details">
          <div className="spec-sections-grid">
            {Object.keys(specs).map((title, index) => {
              const Icon = iconMap[title.toLowerCase()] || FaLayerGroup; // Default to FaLayerGroup if no icon is mapped
              return (
                <div key={index} className="spec-section">
                  <h3 className="spec-section-title">{title.toUpperCase()}</h3>
                  <div className="spec-items-grid">
                    {specs[title].map((item, idx) => (
                      <div key={idx} className="spec-item">
                        <Icon className="me-2" />
                        <div className="spec-item_details">
                          <div className="spec-item-name">{item.name}</div>
                          <div className="spec-item-category">{item.category}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Header */}
        <div className="spec-header text-center">
          <h6 className="spec-subtitle">WHY CHOOSE</h6>
          <h2 className="spec-title">
            {formattedProjectName}
            <span className="spec-title_after"></span>
          </h2>
        </div>

        {/* Features List */}
        {featuresList.length > 0 && (
          <ul className="features-list">
            {featuresList.map((item, index) => (
              <li key={index} className="feature-item">
                <span>{index + 1}) </span>
                {item}
              </li>
            ))}
          </ul>
        )}

        {/* Brochure Card */}
        <div className="card brochure-card border-0 rounded-4 shadow d-flex flex-column flex-md-row overflow-hidden bg-warning-subtle gap-2 gap-md-5">
          {/* Image */}
          <div className="col-md-6">
            <img
              src="/assets/images/banner-02.jpg"
              alt="Brochure"
              className="img-fluid w-100 h-100"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Content */}
          <div className="col-md-5 d-flex flex-column justify-content-center text-center text-md-start">
            <h3 className="mb-3 fw-bold text-dark">
              Join Us on a Journey to Your <br />
              <span className="text-warning">Dream Property</span>
            </h3>
            <p className="text-muted mb-4">
              Download the project brochure to explore amenities, floor plans,
              and more. Get all details instantly!
            </p>
            {brochurePath.length > 0 && (
              <a
                href={`${BASE_URL}/${
                  brochurePath[0].startsWith("/")
                    ? brochurePath[0].substring(1)
                    : brochurePath[0]
                }`}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light btn-lg rounded-pill fw-semibold d-inline-flex align-items-center justify-content-center px-4 py-2"
              >
                <FaDownload className="me-2" />
                DOWNLOAD BROCHURE
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Specification;