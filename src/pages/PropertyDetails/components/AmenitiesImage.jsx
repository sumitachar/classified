import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BASE_URL } from "../../../utils/constants";

const AmenitiesImage = ({ ItemsValue }) => {
  const imageFiles = ItemsValue?.filter((item) => item?.file_type === "amt_img") || [];

  // if no images, prevent slider crash
  const slidesToShow = Math.min(4, imageFiles.length || 1);

  const settings = {
    arrows: false,
    dots: false,
    infinite: imageFiles.length > slidesToShow,
    autoplay: imageFiles.length > 1,
    autoplaySpeed: 3000,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: Math.min(3, imageFiles.length || 1) } },
      { breakpoint: 1024, settings: { slidesToShow: Math.min(2, imageFiles.length || 1) } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  const styles = {
    container: { width: "100%" },
    card: {
      height: "450px",
      borderRadius: "15px",
      overflow: "hidden",
      boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
      transition: "all 0.3s ease",
      position: "relative",
    },
    imageContainer: { height: "400px", overflow: "hidden", position: "relative" },
    image: { width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" },
    contentBox: {
      height: "60px",
      padding: "1rem",
      background: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderBottomLeftRadius: "15px",
      borderBottomRightRadius: "15px",
    },
    amenityName: { fontSize: "1rem", fontWeight: "600", color: "#111827", margin: 0, textAlign: "center" },
    emptyMessage: { textAlign: "center", padding: "2rem", fontSize: "1.1rem", color: "#6b7280", border: "2px dashed #e5e7eb", borderRadius: "10px" },
  };

  // if no images, just show empty message instead of slider
  if (!imageFiles.length) {
    return (
      <div className="container-fluid" style={styles.container}>
        <p style={styles.emptyMessage}>No amenities images available</p>
      </div>
    );
  }

  return (
    <div className="container-fluid" style={styles.container}>
      <div className="heading text-center mb-4">
        <h2 className="spec-title">
          Luxury Amenities
          <span className="spec-title_after"></span>
        </h2>
      </div>

      <Slider {...settings}>
        {imageFiles.map((file, index) => (
          <div key={index} className="px-2">
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="card border-0"
              style={styles.card}
            >
              <div style={styles.imageContainer}>
                <img
                  src={file?.file_path ? `${BASE_URL}${file.file_path}` : "/assets/images/property-box-1.jpg"}
                  alt={file?.file_name || "Amenity image"}
                  style={styles.image}
                  onError={(e) => { e.target.src = "/assets/images/property-box-1.jpg"; }}
                  className="w-100 h-100"
                />
              </div>
              <div style={styles.contentBox}>
                <h3 style={styles.amenityName}>{file?.file_name || "Amenity"}</h3>
              </div>
            </motion.div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AmenitiesImage;
