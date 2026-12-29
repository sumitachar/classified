import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";
import "./propertySlider.css";
import EnqueryModal from "../../components/Modal/EnqueryModal";

// SkeletonCard for loading with external CSS
const SkeletonCard = () => (
  <div className="skeleton-card-wrapper">
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-title"></div>
      {[...Array(5)].map((_, idx) => (
        <div key={idx} className="skeleton-text-line"></div>
      ))}
    </div>
  </div>
);

const PropertySlider = ({
  propertyData,
  totalSlides = 5,
  showViewAll = false,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = React.useRef(null);
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  // console.log("propertyData@@@@@@", propertyData);

  const handleCardClick = (id) => {
    if(!id) return;
    const storedIds = JSON.parse(
      localStorage.getItem("viewedProperties") || "[]"
    );
    navigate(`/property/${id}`);
    if (!storedIds.includes(id)) {
      const updatedIds = [id, ...storedIds].slice(0, 10);
      localStorage.setItem("viewedProperties", JSON.stringify(updatedIds));
    }
  };

 const settings = {
  infinite: true,
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: false,
  dots: false,
  afterChange: (index) => setCurrentSlide(index),
  centerMode: true, // enables spacing using centerPadding
  centerPadding: "5px", // gap between slides
  responsive: [
    {
      breakpoint: 1400,
      settings: { slidesToShow: 3, centerPadding: "5px" },
    },
    {
      breakpoint: 1024,
      settings: { slidesToShow: 2, centerPadding: "5px" },
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 1, centerPadding: "0px" },
    },
  ],
};


  const progress = (currentSlide + 1) / totalSlides;

  const renderSlides = () =>
    propertyData.map((property, i) => (
      <div key={i} className="elements" style={{ cursor: "pointer" }}>
        <div className="property-card">
          <div className="image-container">
            <img src={property.image} alt="Property" />
            <div className="new-label">
              <span className="new-text">{property.looking_type}</span>
              <span className="launch-text">
                {property.type?.toUpperCase()}
              </span>
            </div>
            {/* <div className="payment-plan">{property.paymentPlan}</div> */}
          </div>
          <div className="details">
            <h3 className="title">{property.title}</h3>
            <p className="subtext">{property.type}</p>
            <p className="price">{property.price}</p>
            <p className="location">
              <i className="fa-solid fa-location-dot"></i> {property.location}
            </p>
            <div className="buttons">
              <button
                className="btn interested website-button"
                onClick={() => setShowModal(true)}
              >
                <i className="bx bxs-heart"></i> INTERESTED
              </button>
              <button
                className="btn view-more"
                onClick={() => handleCardClick(property?.slug)}
              >
                <i className="fa-solid fa-eye"></i> VIEW MORE
              </button>
            </div>
          </div>
        </div>
      </div>
    ));

  return (
    <div className="container">
      <div className="main_slider_wrapper position-relative">
        {!propertyData || propertyData.length === 0 ? (
          <div className="skeleton-container">
            {[...Array(4)].map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : (
          <Slider ref={sliderRef} {...settings}>
            {renderSlides()}
          </Slider>
        )}

        {/* Show progress bar only if data is loaded */}
        {propertyData && propertyData.length > 0 && (
          <div className="container">
            <div className="custom-slider-controls">
              <div className="custom-progress-bar">
                <div
                  className="custom-progress-fill"
                  style={{
                    transform: `scaleX(${progress})`,
                    transformOrigin: "left",
                  }}
                ></div>
              </div>
              <div className="custom-arrow-buttons">
                <button
                  type="button"
                  className={`custom-arrow prev ${
                    currentSlide === 0 ? "disabled" : ""
                  }`}
                  onClick={() => sliderRef.current?.slickPrev()}
                  disabled={currentSlide === 0}
                >
                  <i className="fa fa-chevron-left"></i>
                </button>
                <button
                  type="button"
                  className={`custom-arrow next ${
                    progress === 1 ? "disabled" : ""
                  }`}
                  onClick={() => sliderRef.current?.slickNext()}
                  disabled={progress === 1}
                >
                  <i className="fa fa-chevron-right"></i>
                </button>
              </div>
            </div>
          </div>
        )}

        {showViewAll && (
          <div className="text-center mt-4">
            <a href="#" className="a_btn">
              <span>VIEW ALL NEW PROPERTIES</span>
              <i className="fas fa-arrow-right ms-2"></i>
            </a>
          </div>
        )}
      </div>
      <EnqueryModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default PropertySlider;
