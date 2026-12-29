import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { fetchReview } from "../../../api/homePage";

const ClientReview = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Format date from YYYY-MM-DD to "D MMMM YYYY"
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return dateString; // Fallback to original if parsing fails
    }
  };

  // Fetch reviews when the component mounts
  useEffect(() => {
    const loadReviews = async () => {
      try {
        setLoading(true);
        const response = await fetchReview(); // Call the API
        // Map to the component's format
        const formattedReviews = response.data.map((review) => ({
          name: review.name,
          date: formatDate(review.date), // Format the date
          review: review.review_text,
        }));
        setReviews(formattedReviews);
        setLoading(false);
      } catch (err) {
        setError("Failed to load reviews. Please try again later.");
        setLoading(false);
        console.error("Error fetching reviews:", err);
      }
    };
    loadReviews();
  }, []);

  const totalSlides = reviews.length || 4; // Fallback to 4 as in original code

  const settings = {
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    dots: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
    afterChange: (current) => setCurrentSlide(current),
  };

  return (
    <section className="review_main_section body_margin body_padding">
      <div className="container">
        <div className="heading">
          <div className="heading_style" data-border-content="Exclusive">
            <span className="span_text">
              <span>Testimonials</span>
            </span>
            <h2 className="text-uppercase">Client Reviews</h2>
          </div>
          {/* <p className="max_w_p">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis blanditiis ea dolore mollitia...
          </p> */}
        </div>

        {loading ? (
          <div>Loading reviews...</div>
        ) : error ? (
          <div className="text-danger">{error}</div>
        ) : reviews.length === 0 ? (
          <div>No reviews available.</div>
        ) : (
          <>
            <Slider {...settings} ref={sliderRef} className="review_card_slider">
              {reviews.map((review, index) => (
                <div key={index} className="elements">
                  <div className="review_box_card review-card shadow rounded-4 p-4">
                    <div className="d-flex align-items-center mb-3">
                      <div className="avatar rounded-circle">
                        <span className="fw-bold">{review.name.charAt(0)}</span>
                      </div>
                      <div className="ms-3">
                        <h5 className="mb-0">
                          {review.name} <i className="fab fa-google text-danger"></i>
                        </h5>
                        <small className="text-muted">{review.date}</small>
                      </div>
                    </div>
                    <div className="rating mb-2">
                      <i className="fas fa-star text-warning"></i>
                      <i className="fas fa-star text-warning"></i>
                      <i className="fas fa-star text-warning"></i>
                      <i className="fas fa-star text-warning"></i>
                      <i className="fas fa-star-half-alt text-warning"></i>
                      <i className="fas fa-check-circle ms-2"></i>
                    </div>
                    <p className="mb-0">{review.review}</p>
                  </div>
                </div>
              ))}
            </Slider>

            <div className="container">
              <div className="custom-slider-controls mt-4">
                {/* Progress Bar */}
                <div className="custom-progress-bar mb-3">
                  <div
                    className="custom-progress-fill"
                    style={{
                      width: `${((currentSlide % totalSlides) + 1) / totalSlides * 100}%`,
                      height: "6px",
                      transition: "width 0.3s ease",
                    }}
                  ></div>
                </div>

                {/* Arrow Buttons */}
                <div className="custom-arrow-buttons d-flex justify-content-between">
                  <button
                    type="button"
                    className={`custom-arrow prev btn btn-outline-primary ${
                      currentSlide === 0 ? "opacity-50 pointer-events-none" : ""
                    }`}
                    onClick={() => sliderRef.current?.slickPrev()}
                    disabled={currentSlide === 0}
                  >
                    <i className="fa fa-chevron-left"></i>
                  </button>

                  <button
                    type="button"
                    className={`custom-arrow next btn btn-outline-primary ${
                      (currentSlide + 1) === totalSlides ? "opacity-50 pointer-events-none" : ""
                    }`}
                    onClick={() => sliderRef.current?.slickNext()}
                    disabled={(currentSlide + 1) === totalSlides}
                  >
                    <i className="fa fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ClientReview;