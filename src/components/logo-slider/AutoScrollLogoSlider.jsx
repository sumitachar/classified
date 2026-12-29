import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const AutoScrollLogoSlider = ({ 
  title = "Projects",
  subtitle = "Most Exclusive",
  description = "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
  logos = [],
  borderContent = "Exclusive",
  className = ""
}) => {
  const settings = {
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0, // Crucial for continuous scroll
    speed: 5000,      // Adjust scroll speed
    cssEase: 'linear',
    rtl: false,
    arrows: false,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2
        }
      }
    ]
  };

  // Default logos if none provided
  const defaultLogos = Array(7).fill("/assets/images/logo-slider-01.webp");
  const logosToDisplay = logos.length > 0 ? logos : defaultLogos;

  return (
    <section className={`auto-scroll-logo-slider ${className}`}>
      <div className="container">
        <div className="heading">
          <div className="heading_style" data-border-content={borderContent}>
            <span className="span_text">
              <span>{subtitle}</span>
            </span>
            <h2 className="text-uppercase">{title}</h2>
          </div>
          <p className="max_w_p">{description}</p>
        </div>
      </div>

      <div className="container-fluid">
        <Slider {...settings} className="slider left-to-right">
          {logosToDisplay.map((logo, index) => (
            <div className="elements p-2" key={index}>
              <div className="slider-item">
                <img src={typeof logo === 'string' ? logo : logo.image} 
                     alt={typeof logo === 'string' ? `Logo ${index + 1}` : logo.alt} />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default AutoScrollLogoSlider;