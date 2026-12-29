import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { fetchHomeSliderProperties } from '../../../api/homePage';
import { BASE_URL } from '../../../utils/constants';
import { Link } from 'react-router-dom';

const ExclusiveProject = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProperties = async () => {
      try {
        setLoading(true);
        const data = await fetchHomeSliderProperties("exclusive");

        // Filter and transform data
        const exclusiveProperties = data
          .filter(property => property.extradetails?.exclusive === 1)
          .map(property => ({
            ...property,
            formattedPrice: property.detail?.property_price
              ? `₹${parseInt(property.detail.property_price).toLocaleString('en-IN')}`
              : 'Price on request',
            imageUrl: property.media?.file_path
              ? `${BASE_URL}/${property.media.file_path}`
              : '/assets/images/property-box-1.jpg'
          }));

        setProperties(exclusiveProperties);
      } catch (err) {
        setError(err.message || "Failed to load exclusive properties");
        console.error("Error loading properties:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProperties();
  }, []);

  const settings = {
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    dots: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  // Helper functions
  const getPropertyTitle = (property) => {
    return property.locations?.project ||
      property.locations?.locality ||
      'Premium Property';
  };

  const getLocationText = (property) => {
    if (!property.locations) return 'Location not specified';
    return `${property.locations.locality || ''}${property.locations.city ? `, ${property.locations.city}` : ''}`.trim() || 'Location not specified';
  };

  const getBHKText = (property) => {
    if (property.profiles?.bedrooms) {
      return `${property.profiles.bedrooms} BHK ${property.category || ''}`;
    }
    return property.category || 'Property';
  };

  const getAreaText = (property) => {
    if (property.profiles?.carpet_area) {
      return `${property.profiles.carpet_area} ${property.profiles.carpet_unit || 'sqft'}`;
    }
    return 'Area not specified';
  };

  if (loading) {
    return (
      <section className="exclusive_projects_main body_margin">
        <div className="container">
          <div className="heading">
            <div className="heading_style" data-border-content="Exclusive">
              <span className="span_text">
                <span>Most Exclusive</span>
              </span>
              <h2 className="text-uppercase">Projects</h2>
            </div>
          </div>
        </div>
        <div className="text-center py-5">Loading exclusive properties...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="exclusive_projects_main body_margin">
        <div className="container">
          <div className="heading">
            <div className="heading_style" data-border-content="Exclusive">
              <span className="span_text">
                <span>Most Exclusive</span>
              </span>
              <h2 className="text-uppercase">Projects</h2>
            </div>
          </div>
        </div>
        <div className="text-center py-5 text-danger">Error: {error}</div>
      </section>
    );
  }

  return (
    <section className="exclusive_projects_main body_margin">
      <div className="container">
        <div className="heading">
          <div className="heading_style" data-border-content="Exclusive">
            <span className="span_text">
              <span>Most Exclusive</span>
            </span>
            <h2 className="text-uppercase">Projects</h2>
          </div>
          <p className="max_w_p">
            Discover our handpicked selection of premium properties that offer exceptional
            quality, unique features, and prime locations for discerning buyers.
          </p>
        </div>
      </div>

      <div className="container">
        {properties.length > 0 ? (
          <Slider {...settings} className="exclusive_card_slider">
            {properties.map((property) => (
              <Link to={`/property/${property.id}`} key={property.id}>
                <div className="elements">
                  <div className="exclusive_card">
                    <div className="row p-0 m-0">
                      <div className="col-md-7 p-0 m-0">
                        <div className="imgDiv">
                          <span className="exclusive-badge">Exclusive</span>
                          <img
                            src={property?.imageUrl || "/assets/images/property-box-1.jpg"}
                            alt={getPropertyTitle(property)}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = '/default-property-image.jpg';
                            }}
                          />
                        </div>
                      </div>
                      <div className="col-md-5 p-0 m-0">
                        <div className="card-content">
                          <h2 className="title">{getPropertyTitle(property)}</h2>
                          <p className="details">
                            <i className='bx bx-map'></i> {getLocationText(property)}
                          </p>
                          <p className="details">
                            <i className='bx bx-buildings'></i>
                            Type: {property.property_type === 'residential' ? 'Residential' : 'Commercial'}
                          </p>
                          <p className="details">
                            <i className='bx bx-home'></i> {getBHKText(property)}
                          </p>
                          <p className="details">
                            <i className='bx bx-expand'></i> {getAreaText(property)}
                          </p>
                          <p className="price">{property.formattedPrice}</p>
                          <span className="explore-btn">
                            EXPLORE <i className='bx bx-right-arrow-alt'></i>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

            ))}
          </Slider>
        ) : (
          <div className="text-center py-5">
            <p>No exclusive properties available at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExclusiveProject;