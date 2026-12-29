import React, { useEffect, useState } from "react";
import "@/css/style.css";
import { BASE_URL } from "../../utils/constants";
import { fetchAboutCompany } from "../../api/ExtraApi";
import AboutImageSlider from "../../components/Slider/AboutImageSlider";


// Skeleton Components
const SkeletonBanner = () => (
  <section className="position-relative">
    <div className="main_banner inner_banner skeleton">
      <div className="skeleton-image" style={{ height: "400px" }}></div>
      <div className="inner_banner_text">
        <ul className="skeleton-breadcrumbs">
          <li className="skeleton-text" style={{ width: "60px" }}></li>
          <li className="skeleton-text" style={{ width: "80px" }}></li>
        </ul>
      </div>
    </div>
  </section>
);

const SkeletonAboutUs = () => (
  <section className="aboutus_main_section body_padding body_margin mt-0">
    <div className="container">
      <div className="about-us-section">
        <div className="row align-items-center">
          <div className="col-md-6 position-relative">
            <div className="skeleton-image" style={{ height: "500px", borderRadius: "2rem" }}></div>
          </div>
          <div className="col-md-6">
            <div className="skeleton-text" style={{ width: "200px", height: "40px", marginBottom: "1rem" }}></div>
            <div className="skeleton-text" style={{ width: "100%", height: "20px", marginBottom: "0.5rem" }}></div>
            <div className="skeleton-text" style={{ width: "80%", height: "20px", marginBottom: "0.5rem" }}></div>
            <div className="skeleton-text" style={{ width: "90%", height: "20px" }}></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SkeletonVideo = () => (
  <section className="video_us_about_main body_margin">
    <div className="container">
      <div className="video-section mt-5">
        <div className="skeleton-image" style={{ height: "300px", borderRadius: "1rem" }}></div>
      </div>
    </div>
  </section>
);

const SkeletonMission = () => (
  <section className="mission-section body_padding body_margin mb-0">
    <div className="container">
      <div className="skeleton-text" style={{ width: "150px", height: "30px", margin: "0 auto 1rem" }}></div>
      <div className="skeleton-text" style={{ width: "60%", height: "20px", margin: "0 auto 2rem" }}></div>
      <div className="row g-4 mt-3">
        {[...Array(3)].map((_, index) => (
          <div className="col-md-4" key={index}>
            <div className="mission-card">
              <div className="skeleton-icon" style={{ width: "50px", height: "50px", marginBottom: "1rem" }}></div>
              <div className="skeleton-text" style={{ width: "100px", height: "20px", marginBottom: "0.5rem" }}></div>
              <div className="skeleton-text" style={{ width: "80%", height: "20px" }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SkeletonVision = () => (
  <section className="our_vission_main body_margin">
    <div className="container">
      <div className="heading">
        <div className="skeleton-text" style={{ width: "200px", height: "40px", marginBottom: "1rem" }}></div>
        <div className="skeleton-text" style={{ width: "50%", height: "20px", margin: "0 auto 2rem" }}></div>
      </div>
      <div className="row g-4 mt-4">
        {[...Array(5)].map((_, index) => (
          <div className={index < 3 ? "col-md-4" : "col-md-6"} key={index}>
            <div className="value-card">
              <div>
                <div className="skeleton-text" style={{ width: "150px", height: "25px", marginBottom: "0.5rem" }}></div>
                <div className="skeleton-text" style={{ width: "80%", height: "20px" }}></div>
              </div>
              <div className="skeleton-icon" style={{ width: "60px", height: "60px" }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SkeletonStats = () => (
  <section className="stats-section">
    <div className="container">
      <div className="stats-grid mt-4">
        {[...Array(4)].map((_, index) => (
          <div className="stat-card" key={index}>
            <div className="skeleton-icon" style={{ width: "50px", height: "50px", marginBottom: "1rem" }}></div>
            <div className="skeleton-text" style={{ width: "100px", height: "30px", marginBottom: "0.5rem" }}></div>
            <div className="skeleton-text" style={{ width: "80px", height: "20px" }}></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SkeletonAchievements = () => (
  <section className="our_achivment_section body_margin boddy_padding">
    <div className="heading">
      <div className="skeleton-text" style={{ width: "200px", height: "40px", margin: "0 auto 2rem" }}></div>
    </div>
    <div className="container mt-3 mt-md-5 overflow-hidden">
      <div className="row align-items-start">
        <div className="col-lg-6 overflow-hidden">
          <div className="skeleton-image" style={{ height: "400px", borderRadius: "1rem" }}></div>
        </div>
        <div className="col-lg-6 our-achievements__content mt-5">
          <div className="skeleton-text" style={{ width: "100%", height: "20px", marginBottom: "0.5rem" }}></div>
          <div className="skeleton-text" style={{ width: "80%", height: "20px", marginBottom: "0.5rem" }}></div>
          <div className="skeleton-text" style={{ width: "90%", height: "20px" }}></div>
        </div>
      </div>
    </div>
  </section>
);

const About = () => {
  const [aboutData, setAboutData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCompanyDetails = async () => {
      try {
        const data = await fetchAboutCompany();
        setAboutData(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching about:", err);
        setError(err.message);
        setLoading(false);
      }
    };
    loadCompanyDetails();
  }, []);

  const styles = {
    errorContainer: {
      margin: "2rem auto",
      maxWidth: "600px",
      textAlign: "center",
    },
  };

  if (loading) {
    return (
      <div className="skeleton-wrapper">
        <SkeletonBanner />
        <SkeletonAboutUs />
        <SkeletonVideo />
        <SkeletonMission />
        <SkeletonVision />
        <SkeletonStats />
        <SkeletonAchievements />
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Oops, something went wrong!</h4>
          <p>{error}</p>
          <hr />
          <p className="mb-0">Please try refreshing the page or contact support.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Banner Section */}
      <section className="position-relative">
        <div className="main_banner inner_banner">
          <figure>
            <img src="/assets/images/banner-01.jpg" alt="Banner 1" />
          </figure>
          <div className="inner_banner_text">
            <ul>
              <li>
                <span>About Us</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="aboutus_main_section body_padding body_margin mt-0">
        <img
          src="/assets/images/trending-properties-bg.webp"
          alt=""
          className="bg_image_main"
        />
        <div className="container">
          <div className="about-us-section">
            <div className="row align-items-center ">
              <div className="col-md-6 position-relative mb-4 mb-md-0">
                <div className="row align-items-center">
                  <img
                    src={aboutData?.about?.img1 ? `${BASE_URL}/${aboutData.about.img1}` : "/assets/images/property-box-1.jpg"}
                    className="img_1_main"
                    alt={aboutData?.about?.title || "Consultation"}
                    onError={(e) => { e.target.src = "/assets/images/property-box-1.jpg"; }}
                  />
                </div>
              </div>
              <div className="col-md-6">
                <h2 className="mb-3">{aboutData?.about?.title || "About Us"}</h2>
                <p>{aboutData?.about?.content || "No content available."}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Video */}
      <section className="video_us_about_main body_margin">
        <div className="container">
          <div className="video-section mt-5" id="videoContainer">
            {aboutData?.about?.video ? (
              <video
                id="aboutVideo"
                className="video-player"
                controls
                autoPlay
                loop
                muted
                playsInline
              >
                <source
                  src={`${BASE_URL}/${aboutData.about.video}`}
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            ) : (
              <p className="text-center text-muted">No video available</p>
            )}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="mission-section body_padding body_margin mb-0">
        <div className="container">
          <h2 className="mission-title">Our Mission</h2>
          <p className="max_w_p text-center">
            At Classified Property, our mission is to simplify the property journey by offering transparent, honest, and personalized service, ensuring every client finds their perfect home or investment with confidence.
          </p>
          <div className="row g-4 mt-3">
            <div className="col-md-4">
              <div className="mission-card">
                <i className="fas fa-shield-alt mission-icon"></i>
                <div className="mission-title-small">Security First</div>
                <div className="mission-text">
                  We prioritize safety and protection through innovative solutions and constant vigilance.
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="mission-card">
                <i className="fas fa-brain mission-icon"></i>
                <div className="mission-title-small">Smart Intelligence</div>
                <div className="mission-text">
                  Harnessing AI and data to stay steps ahead and make informed decisions in real-time.
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="mission-card">
                <i className="fas fa-users mission-icon"></i>
                <div className="mission-title-small">Community Impact</div>
                <div className="mission-text">
                  Empowering teams and communities through secure environments and transparency.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="our_vission_main body_margin">
        <div className="container">
          <div className="heading">
            <div className="heading_style" data-border-content="Exclusive">
              <span className="span_text">
                <span>Most Exclusive</span>
              </span>
              <h2 className="text-uppercase">Our Vision</h2>
            </div>
            <p className="max_w_p">
              To be the leading real estate platform, transforming the industry with innovative technology, unparalleled service, and a commitment to trust and transparency.
            </p>
          </div>
          <div className="row g-4 mt-4">
            <div className="col-md-4">
              <div className="value-card">
                <div>
                  <div>
                    <span className="value-number">01</span>
                    <span className="value-title">Trust</span>
                  </div>
                  <div className="value-description">
                    Creating reliability through transparent and prompt service.
                  </div>
                </div>
                <div className="value-icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/nocovwne.json"
                    trigger="loop"
                    colors="primary:#121331,secondary:#3a47d5"
                    style={{ width: "60px", height: "60px" }}
                  ></lord-icon>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="value-card">
                <div>
                  <div>
                    <span className="value-number">02</span>
                    <span className="value-title">Transparency</span>
                  </div>
                  <div className="value-description">
                    Promoting accountability and clear communication across all touchpoints.
                  </div>
                </div>
                <div className="value-icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/hrqwmuhr.json"
                    trigger="loop"
                    colors="primary:#121331,secondary:#3a47d5"
                    style={{ width: "60px", height: "60px" }}
                  ></lord-icon>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="value-card">
                <div>
                  <div>
                    <span className="value-number">03</span>
                    <span className="value-title">Customer Focused</span>
                  </div>
                  <div className="value-description">
                    Our client-focused approach offers accessible and personalized service to every customer.
                  </div>
                </div>
                <div className="value-icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/psnhyobz.json"
                    trigger="loop"
                    colors="primary:#121331,secondary:#3a47d5"
                    style={{ width: "60px", height: "60px" }}
                  ></lord-icon>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="value-card">
                <div>
                  <div>
                    <span className="value-number">04</span>
                    <span className="value-title">Integrity</span>
                  </div>
                  <div className="value-description">
                    Cultivating trust by consistently delivering reliable, insightful service.
                  </div>
                </div>
                <div className="value-icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/qghrdngw.json"
                    trigger="loop"
                    colors="primary:#121331,secondary:#3a47d5"
                    style={{ width: "60px", height: "60px" }}
                  ></lord-icon>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="value-card">
                <div>
                  <div>
                    <span className="value-number">05</span>
                    <span className="value-title">Dedication</span>
                  </div>
                  <div className="value-description">
                    Unwavering in our mission, we commit to achieving customer satisfaction and delivering success.
                  </div>
                </div>
                <div className="value-icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/slkvuvfs.json"
                    trigger="loop"
                    colors="primary:#121331,secondary:#3a47d5"
                    style={{ width: "60px", height: "60px" }}
                  ></lord-icon>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid mt-4">
            <div className="stat-card">
              <div className="icon_wrapper">
                <lord-icon
                  src="https://cdn.lordicon.com/eszyyflr.json"
                  trigger="loop"
                  colors="primary:#ffffff,secondary:#3a47d5"
                  style={{ width: "50px", height: "50px" }}
                ></lord-icon>
              </div>
              <h3>{aboutData?.about?.team || "0"}+</h3>
              <p>Team Members</p>
            </div>
            <div className="stat-card">
              <div className="icon_wrapper">
                <lord-icon
                  src="https://cdn.lordicon.com/hrqwmuhr.json"
                  trigger="loop"
                  colors="primary:#ffffff,secondary:#3a47d5"
                  style={{ width: "50px", height: "50px" }}
                ></lord-icon>
              </div>
              <h3>{aboutData?.about?.property_sold || "0"}+</h3>
              <p>Sq.ft. of Properties Sold</p>
            </div>
            <div className="stat-card">
              <div className="icon_wrapper">
                <lord-icon
                  src="https://cdn.lordicon.com/hrqwmuhr.json"
                  trigger="loop"
                  colors="primary:#ffffff,secondary:#3a47d5"
                  style={{ width: "50px", height: "50px" }}
                ></lord-icon>
              </div>
              <h3>{aboutData?.about?.developer || "0"}+</h3>
              <p>Developers</p>
            </div>
            <div className="stat-card">
              <div className="icon_wrapper">
                <lord-icon
                  src="https://cdn.lordicon.com/uvextprq.json"
                  trigger="loop"
                  colors="primary:#ffffff,secondary:#3a47d5"
                  style={{ width: "50px", height: "50px" }}
                ></lord-icon>
              </div>
              <h3>{aboutData?.about?.buyers || "0"}+</h3>
              <p>Property Buyers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="our_achivment_section body_margin body_padding">
        <div className="heading">
          <div className="heading_style" data-border-content="Our Achievement">
            <h2 className="text-uppercase">Our Achievement</h2>
          </div>
        </div>
        <div className="container mt-3 mt-md-5 overflow-hidden">
          <div className="row align-items-start">
            <div className="col-lg-6 overflow-hidden">
              <AboutImageSlider ItemsValue={aboutData?.achievement} />
            </div>
            <div className="col-lg-6 our-achievements__content mt-5">
              <p>
                At Classified Property, our achievements reflect our commitment to excellence. From helping thousands of buyers find their dream homes to partnering with top developers, we’ve built a legacy of trust and success in the real estate industry.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
