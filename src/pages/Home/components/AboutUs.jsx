import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { fetchOurDevelopers } from "../../../api/homePage";
import { BASE_URL } from "../../../utils/constants";
import "../home.css";

const AboutUs = () => {
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const logoSliderSettings = {
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 5000,
    cssEase: "linear",
    rtl: false,
    arrows: false,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  useEffect(() => {
    const loadDevelopers = async () => {
      try {
        setLoading(true);
        const data = await fetchOurDevelopers();
        setDevelopers(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadDevelopers();
  }, []);

  return (
    <>
      <section className="aboutus_main_section body_padding body_margin">
        <img
          src="/assets/images/trending-properties-bg.webp"
          alt=""
          className="bg_image_main"
        />
        <div className="container">
          <div className="about-us-section">
            <div className="row align-items-center ">
              <div className="col-md-6 position-relative pb-4 p-md-0 m-0">
                {/* <div className="row align-items-center"> */}
                {/* <div className="col-md-12"> */}
                <img
                  src="/assets/images/banner-01.jpg"
                  className="img_1_main"
                  alt="Consultation"
                />
              </div>
              <div className="col-md-6 p-md-5">
                <h6 className="text-uppercase">About Us</h6>
                <h2 className="mb-3">Know More About Our Company</h2>
                <p>
                  Classified property dedicated to providing exceptional real
                  estate services with a focus on quality, transparency, and
                  customer satisfaction. We strive to make your property journey
                  smooth and successful.
                </p>
                <p className="mb-4">
                  <strong>Realty Services Par Excellence</strong>
                  <br />
                  Since 1991
                </p>
                <a href="#" className="btn btn-outline-dark rounded-pill me-2">
                  <i className="fas fa-arrow-right me-2"></i> Explore
                </a>
                <a href="#" className="btn btn-light rounded-pill">
                  <i className="fas fa-arrow-right me-2"></i> Our CSR Activities
                </a>
              </div>
            </div>

            <div className="lottie_about">
              <div>
                <lottie-player
                  src="https://assets6.lottiefiles.com/packages/lf20_0yfsb3a1.json"
                  background="transparent"
                  speed="1"
                  style={{
                    width: "60px",
                    maxHeight: "45px",
                    margin: "auto",
                    marginBottom: "15px",
                  }}
                  loop
                  autoplay
                />
                <p>Realty Services Par Excellence</p>
              </div>
              <div>
                <lord-icon
                  src="https://cdn.lordicon.com/dnoiydox.json"
                  trigger="loop"
                  style={{ width: "60px", height: "60px" }}
                />
                <p>30+ Years of Industry Excellence</p>
              </div>
              <div>
                <lord-icon
                  src="https://cdn.lordicon.com/zpxybbhl.json"
                  trigger="loop"
                  style={{ width: "60px", height: "60px" }}
                />
                <p>Complete Property Solutions</p>
              </div>
              <div>
                <lord-icon
                  src="https://cdn.lordicon.com/qhviklyi.json"
                  trigger="loop"
                  style={{ width: "60px", height: "60px" }}
                />
                <p>Trusted by Lacs of Clients</p>
              </div>
              <div>
                <lord-icon
                  src="https://cdn.lordicon.com/urhcgqxz.json"
                  trigger="loop"
                  style={{ width: "60px", height: "60px" }}
                />
                <p>Properties for Every Requirement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="logo_slider-container body_padding body_margin">
        <div className="container">
          <div className="heading">
            <div className="heading_style" data-border-content="Exclusive">
              <span className="span_text">
                <span>Legacy</span>
              </span>
              <h2 className="text-uppercase">Our Developers</h2>
            </div>
            {/* <p className="max_w_p">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis
              blanditiis ea dolore mollitia, facere, dignissimos, ab et nemo
              incidunt rem ratione officia magni officiis illum hic velit enim
              illo aliquid?
            </p> */}
          </div>
        </div>

        <div className="container">
          {loading && <p className="text-center">Loading...</p>}
          {error && <p className="text-danger text-center">{error}</p>}
          {!loading && !error && (
            <Slider {...logoSliderSettings} className="slider left-to-right">
              {developers.map((dev, index) => (
                <div className="elements p-2" key={index}>
                  <div className="slider-item d-flex justify-content-center align-items-center">
                    <img
                      src={`${BASE_URL}${dev.logo}`}
                      alt={`Developer ${index + 1}`}
                      style={{
                        width: "auto",
                        objectFit: "containt",
                        display: "block",
                      }}
                    />
                  </div>
                </div>
              ))}
            </Slider>
          )}
        </div>
      </section>

      <section className="download_main_section body_margin">
        <div className="container">
          <div className="download_card rounded-4 overflow-hidden shadow">
            <div className="row g-0">
              <div className="col-md-6">
                <img
                  src="/assets/images/banner-02.jpg"
                  className="img-fluid"
                  alt="People moving a sofa"
                />
              </div>
              <div className="col-md-6 d-flex align-items-center">
                <div className="content">
                  <h3 className="fw-bold">Handholding till</h3>
                  <h2 className="">Handover and Beyond</h2>
                  <p>
                    Experience beyond the traditional ‘after-sales support’ for
                    the first time. Every customer is a prized asset to us and
                    we honour this relationship over everything else.
                  </p>
                  <a href="#" className="d-flex align-items-center" download="">
                    <i className="fas fa-download me-2"></i> DOWNLOAD OUR
                    BROCHURE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
