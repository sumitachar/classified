import React, { useEffect, useState, useRef, useLayoutEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchProductDetails } from "../../api/homePage";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "./property.css";
import PropertyMediaGallery from "./components/PropertyMediaGallery";
import PropertyDescription from "./components/PropertyDescription";
import PropertyBanner from "./components/PropertyBanner";
import PropertyTabs from "./components/PropertyTabs";

const PropertyDetails = () => {
  const { id: slug } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const mainSliderRef = useRef(null);
  const thumbnailSliderRef = useRef(null);

  // Fetch property data
  useEffect(() => {
    const getPropertyDetails = async () => {
      try {
        setLoading(true);
        const response = await fetchProductDetails(slug); // slug দিয়ে API কল
        // console.log("Property Details Response:", response); // Debugging line
        setProperty(response);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch property:", err);
        setError("Failed to load property details. Please try again later.");
      } finally {
        setLoading(false); // Ensure loading is set to false after API call
      }
    };

    if (slug) {
      getPropertyDetails();
    }
  }, [slug]);

  // Initialize Fancybox
  useLayoutEffect(() => {
    if (property) {
      Fancybox.bind("[data-fancybox]", {
        Thumbs: {
          type: "classic",
        },
        Toolbar: {
          display: {
            left: [],
            middle: [],
            right: ["slideshow", "thumbs", "close"],
          },
        },
        Slideshow: {
          autoStart: true,
          speed: 1000,
        },
      });
    }

    return () => {
      Fancybox.destroy();
    };
  }, [property]);

  const mainSliderSettings = {
    dots: true,
    infinite: true,
    autoplay: false,
    autoplaySpeed: 3000,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    fade: true,
    afterChange: (current) => setCurrentImage(current),
    ref: mainSliderRef,
  };

  const thumbnailSliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    focusOnSelect: true,
    responsive: [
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
    ref: thumbnailSliderRef,
  };

  const galleryImages =
    property?.medias
      ?.filter((m) => m.file_type === "photo")
      .map((m) => m.file_path) || [];
  const galleryVideos =
    property?.medias
      ?.filter((m) => m.file_type === "video")
      .map((m) => m.file_path) || [];

  const allMedia = [
    ...galleryImages.map((img) => ({ type: "image", src: img })),
    ...galleryVideos.map((video) => ({ type: "video", src: video })),
  ];

  const bannerImage = galleryImages[0] || "";

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger text-center mt-5">{error}</div>;
  }

  if (!property) {
    return (
      <div className="alert alert-danger text-center mt-5">
        No property found.
      </div>
    );
  }


  return (
    <div className="property-details-page">
      <PropertyBanner bannerImage={bannerImage} />

      <section className="property-details-section py-5">
        <div className="container">
          <div className="row">
            <PropertyMediaGallery
              allMedia={allMedia}
              currentImage={currentImage}
              setCurrentImage={setCurrentImage}
              mainSliderSettings={mainSliderSettings}
              thumbnailSliderSettings={thumbnailSliderSettings}
            />
            <div className="col-lg-1"></div>

            <PropertyDescription property={property} />
          </div>

          <PropertyTabs property={property} />
        </div>
      </section>
    </div>
  );
};

export default PropertyDetails;
