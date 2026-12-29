import React, { useEffect, useState } from 'react';
import '@/css/style.css';
import { fetchEventsCompany } from '../../api/ExtraApi';
import { BASE_URL } from '../../utils/constants';

const EventGallery = () => {
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      try {
        const response = await fetchEventsCompany();
        setEventData(response);
      } catch (error) {
        setError('Failed to fetch event posts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, []);

  return (
    <>
      {/* Banner Section */}
      <section className="position-relative">
        <div className="main_banner inner_banner">
          <figure>
            <img src="assets/images/banner-01.jpg" alt="banner" />
          </figure>
          <div className="inner_banner_text">
            <ul>
              
              <li><span>About Us</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Event Gallery Section */}
      <section className="event-gallery-section body_margin overflow_hidden">
        <div className="container">
          <div className="heading">
            <div className="heading_style" data-border-content="Exclusive">
              <span className="span_text">
                <span>Most Exclusive</span>
              </span>
              <h2 className="text-uppercase">Show Our Events</h2>
            </div>
            {/* <p className="max_w_p">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit...
            </p> */}
          </div>

          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-danger">{error}</p>
          ) : (
            <div className="row g-4 event-gallery mt-4">
              {eventData.map((item, index) => (
                <div key={index} className="col-sm-6 col-md-4">
                    <div className="event-gallery__card">
                      <img
                        src={`${BASE_URL}/${item.img}`}
                        alt={item.name}
                        className="img-fluid event-gallery__img"
                      />
                      <div className="event-gallery__overlay">
                        <p className="event-gallery__caption">{item.name}</p>
                      </div>
                    </div>
         
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{ display: 'none' }}
      >
        <lord-icon
          src="https://cdn.lordicon.com/jvucoldz.json"
          trigger="loop"
          colors="primary:#ffffff,secondary:#3a47d5"
          style={{ width: '40px', height: '40px' }}
        ></lord-icon>
      </button>
    </>
  );
};

export default EventGallery;
