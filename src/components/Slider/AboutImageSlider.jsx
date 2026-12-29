import React, { useRef, useState, useEffect } from 'react';
import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BASE_URL } from '../../utils/constants';

const AboutImageSlider = ({ ItemsValue }) => {
    const sliderRef = useRef(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [progress, setProgress] = useState(0);

    const achievements = ItemsValue || [];
    const totalSlides = achievements.length;
    const slidesToShow = 2;

    useEffect(() => {
        const visibleSlides = Math.min(slidesToShow, totalSlides);
        const maxSlideIndex = totalSlides - visibleSlides;
        setProgress(currentSlide / maxSlideIndex || 0);
    }, [currentSlide, totalSlides]);

    const settings = {
        arrows: false,
        dots: false,
        infinite: true,
        autoplay: true,
        speed: 500,
        slidesToShow,
        slidesToScroll: 1,
        beforeChange: (_, next) => setCurrentSlide(next),
        responsive: [
            { breakpoint: 1280, settings: { slidesToShow: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 1 } },
        ]
    };

    const styles = {
        container: {
            padding: '3rem 1rem',
            maxWidth: '1400px',
            margin: '0 auto'
        },
        card: {
            height: '250px',
            borderRadius: '15px',
            overflow: 'hidden',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease',
            position: 'relative'
        },
        imageContainer: {
            height: '400px',
            overflow: 'hidden',
            position: 'relative'
        },
        image: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
        },
        emptyMessage: {
            textAlign: 'center',
            padding: '2rem',
            fontSize: '1.1rem',
            color: '#6b7280',
            border: '2px dashed #e5e7eb',
            borderRadius: '10px'
        }
    };

    return (
        <div style={styles.container}>
            {achievements.length > 0 ? (
                <>
                    <Slider ref={sliderRef} {...settings}>
                        {achievements.map((achievement) => (
                            <div key={achievement.id} className="px-2">
                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    transition={{ duration: 0.3 }}
                                    style={styles.card}
                                >
                                    <div style={styles.imageContainer}>
                                        <img
                                            src={achievement.img ? `${BASE_URL}/${achievement.img}` : '/assets/images/property-box-1.jpg'}
                                            alt={achievement.text || 'Achievement'}
                                            style={styles.image}
                                            onError={(e) => { e.target.src = '/assets/images/property-box-1.jpg'; }}
                                        />
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </Slider>

                    {/* Custom Controls */}
                    <div className="custom-slider-controls mt-4">
                        <div className="custom-progress-bar" style={{ height: "6px", background: "#e5e7eb", borderRadius: "4px", overflow: "hidden", marginBottom: "1rem" }}>
                            <div
                                className="custom-progress-fill"
                                style={{
                                    height: "100%",
                                    width: "100%",
                                    transform: `scaleX(${progress})`,
                                    transformOrigin: "left",
                                    transition: "transform 0.3s ease"
                                }}
                            ></div>
                        </div>
                        <div className="custom-arrow-buttons flex justify-center gap-4">
                            <button
                                type="button"
                                className={`custom-arrow prev ${currentSlide === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                                onClick={() => sliderRef.current?.slickPrev()}
                                disabled={currentSlide === 0}
                                style={{ padding: "0.5rem 1rem", borderRadius: "5px", border: "none" }}
                            >
                                <i className="fa fa-chevron-left"></i>
                            </button>
                            <button
                                type="button"
                                className={`custom-arrow next ${progress === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                                onClick={() => sliderRef.current?.slickNext()}
                                disabled={progress === 1}
                                style={{ padding: "0.5rem 1rem", borderRadius: "5px", border: "none" }}
                            >
                                <i className="fa fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </>
            ) : (
                <p style={styles.emptyMessage}>No achievements available</p>
            )}
        </div>
    );
};

export default AboutImageSlider;
