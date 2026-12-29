import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { fetchOurDeveloper } from "../../../api/homePage";
import { BASE_URL } from "../../../utils/constants";

const Testimonial = () => {
  const sliderRef = useRef();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch testimonials when the component mounts
  useEffect(() => {
    const loadTestimonials = async () => {
      try {
        setLoading(true);
        const response = await fetchOurDeveloper(); // Call the API
        // Map API data to component's format
        const formattedTestimonials = response.data.map((developer) => ({
          image: `${BASE_URL}/${developer.img}`,
          name: developer.name,
          position: developer.designation,
          desc: developer.reviews,
          company: {
            logo: `${BASE_URL}/${developer.logo}`,
            name: developer.company_name,
          },
        }));
        setTestimonials(formattedTestimonials);
        setLoading(false);
      } catch (err) {
        setError("Failed to load testimonials. Please try again later.");
        setLoading(false);
        console.error("Error fetching testimonials:", err);
      }
    };
    loadTestimonials();
  }, []);

  const totalSlides = testimonials.length || 1; // Avoid division by zero

  const settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    autoplay: true,
    autoplaySpeed: 4000,
    afterChange: (index) => setCurrentSlide(index),
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="testimonial-section body_padding">
      <div className="container">
        <div className="heading">
          <div className="heading_style" data-border-content="Comments">
            <span className="span_text">
              <span>Associated</span>
            </span>
            <h2 className="text-uppercase">Esteemed Developer</h2>
          </div>
          <p className="max_w_p">
            Our close relationship with developers speaks volumes about our
            commitment to quality and trust, ensuring you get access to the best
            properties on the market.
          </p>
        </div>

        <div className="row justify-content-center mt-5">
          <div className="col-md-12 col-lg-8">
            {loading ? (
              <div>Loading testimonials...</div>
            ) : error ? (
              <div className="text-danger">{error}</div>
            ) : testimonials.length === 0 ? (
              <div>No testimonials available.</div>
            ) : (
              <div className="testimonial-slider">
                <Slider ref={sliderRef} {...settings}>
                  {testimonials.map((t, index) => (
                    <div key={index} className="testimonial-box">
                      <div className="testimonial-content">
                        <div className="testimonial-image">
                          <img src={t.image} alt="User" />
                        </div>
                        <div className="testimonial-text">
                          <div className="testimonial-name">{t.name}</div>
                          <div className="testimonial-position">{t.position}</div>
                          <p className="testimonial-desc">{t.desc}</p>
                          <div className="testimonial-logo">
                            <img src={t.company.logo} alt="Company" />
                            <span>{t.company.name}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>
            )}

            {/* Progress Bar and Arrows */}
            {!loading && !error && testimonials.length > 0 && (
              <div className="container mt-3">
                <div className="custom-slider-controls">
                  <div className="custom-progress-bar">
                    <div
                      className="custom-progress-fill"
                      style={{
                        transform: `scaleX(${(currentSlide + 1) / totalSlides})`,
                        transformOrigin: "left",
                        height: "4px",
                        transition: "transform 0.5s ease",
                      }}
                    ></div>
                  </div>

                  <div className="custom-arrow-buttons mt-3 d-flex justify-content-center gap-2">
                    <button
                      type="button"
                      className={`custom-arrow prev btn btn-outline-primary ${
                        currentSlide === 0 ? "disabled" : ""
                      }`}
                      onClick={() => sliderRef.current.slickPrev()}
                      disabled={currentSlide === 0}
                    >
                      <i className="fa fa-chevron-left"></i>
                    </button>
                    <button
                      type="button"
                      className={`custom-arrow next btn btn-outline-primary ${
                        currentSlide === totalSlides - 1 ? "disabled" : ""
                      }`}
                      onClick={() => sliderRef.current.slickNext()}
                      disabled={currentSlide === totalSlides - 1}
                      >
                      <i className="fa fa-chevron-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;