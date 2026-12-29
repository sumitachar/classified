import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductDetails } from '../../api/homePage';
import { BASE_URL } from '../../utils/constants';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import './property.css';

const PropertyDetails = () => {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentImage, setCurrentImage] = useState(0);
    const [activeTab, setActiveTab] = useState('overview');
    const mainSliderRef = useRef(null);
    const thumbnailSliderRef = useRef(null);
    const tabRefs = useRef({});
    const scrollTimeoutRef = useRef(null);
    const isManualScrollRef = useRef(false);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                setLoading(true);
                const response = await fetchProductDetails(id);
                setProperty(response);
                setError(null);
            } catch (error) {
                console.error('Failed to fetch property:', error);
                setError('Failed to load property details. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchProperty();
    }, [id]);

    // Initialize Fancybox when component mounts and when images are loaded
    useEffect(() => {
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
                speed: 1000
            },
        });

        return () => {
            Fancybox.destroy();
        };
    }, [property]);

    // Set up intersection observer for scroll-based tab activation
    useEffect(() => {
        if (!property) return;

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5,
        };

        const observer = new IntersectionObserver((entries) => {
            if (isManualScrollRef.current) return;

            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveTab(entry.target.id);
                }
            });
        }, observerOptions);

        tabs.forEach((tab) => {
            const element = tabRefs.current[tab.id];
            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            tabs.forEach((tab) => {
                const element = tabRefs.current[tab.id];
                if (element) {
                    observer.unobserve(element);
                }
            });
        };
    }, [property]);

    // Main slider settings
    const mainSliderSettings = {
        dots: true,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        fade: true,
        afterChange: (current) => setCurrentImage(current),
        ref: mainSliderRef
    };

    // Thumbnail slider settings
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
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 2,
                }
            }
        ],
        ref: thumbnailSliderRef
    };

    // Sync sliders
    useEffect(() => {
        if (mainSliderRef.current && thumbnailSliderRef.current) {
            mainSliderRef.current.slickGoTo(currentImage);
            thumbnailSliderRef.current.slickGoTo(currentImage);
        }
    }, [currentImage]);

    const handleTabClick = (tabId) => {
        isManualScrollRef.current = true;
        setActiveTab(tabId);

        const element = tabRefs.current[tabId];
        if (element) {
            const headerOffset = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });

            // Clear any existing timeout
            if (scrollTimeoutRef.current) {
                clearTimeout(scrollTimeoutRef.current);
            }

            // Set a timeout to reset the manual scroll flag
            scrollTimeoutRef.current = setTimeout(() => {
                isManualScrollRef.current = false;
            }, 1000);
        }
    };

    // Clean up timeout on unmount
    useEffect(() => {
        return () => {
            if (scrollTimeoutRef.current) {
                clearTimeout(scrollTimeoutRef.current);
            }
        };
    }, []);

    if (loading) return (
        <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    if (error) return <div className="alert alert-danger text-center mt-5">{error}</div>;
    if (!property) return <div className="alert alert-danger text-center mt-5">No property found.</div>;

    // Helper functions
    const safeJSONParse = (value) => {
        try {
            return value ? JSON.parse(value) : [];
        } catch {
            return [];
        }
    };

    const formatPrice = (price) => {
        if (!price) return 'N/A';
        return new Intl.NumberFormat('en-IN').format(price);
    };

    const formatProjectName = (name) => {
        if (!name) return '';
        return name.split('_')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    // Process media
    const galleryImages = property.medias
        ?.filter(media => media.file_type === 'photo')
        .map(media => media.file_path) || [];

    const galleryVideos = property.medias
        ?.filter(media => media.file_type === 'video')
        .map(media => media.file_path) || [];

    const allMedia = [
        ...galleryImages.map(img => ({ type: 'image', src: img })),
        ...galleryVideos.map(video => ({ type: 'video', src: video }))
    ];

    const bannerImage = galleryImages[0] || '';

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'amenities', label: 'Amenities' },
        { id: 'localities', label: 'Localities' },
        { id: 'floorplans', label: 'Floorplans' },
        { id: 'related', label: 'Related Projects' }
    ];

    return (
        <div className="property-details-page">
            {/* Banner */}
            <section className="position-relative">
                <div className="main_banner inner_banner">
                    <figure>
                        <img
                            src={`${BASE_URL}/${bannerImage}`}
                            alt="Property"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = '/placeholder-property.jpg';
                            }}
                        />
                    </figure>
                    <div className="inner_banner_text">
                        <ul>
                            <li><span>Property Details</span></li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Property Info */}
            <section className="property-details-section py-5">
                <div className="container">
                    <div className="row">
                        {/* Media Gallery */}
                        <div className="col-lg-7 mb-4 mb-lg-0">
                            <div className="main-slider mb-3">
                                <Slider {...mainSliderSettings}>
                                    {allMedia.map((media, idx) => (
                                        <div key={`media-${idx}`} className="slider-item">
                                            {media.type === 'image' ? (
                                                <img
                                                    src={`${BASE_URL}/${media.src}`}
                                                    className="img-fluid rounded-3"
                                                    alt={`Property ${idx + 1}`}
                                                    style={{ width: '100%', height: '450px', objectFit: 'cover' }}
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = '/placeholder-property.jpg';
                                                    }}
                                                />
                                            ) : (
                                                <div className="video-wrapper rounded-3">
                                                    <video
                                                        controls
                                                        className="img-fluid"
                                                        style={{ width: '100%', height: '450px', objectFit: 'cover' }}
                                                    >
                                                        <source src={`${BASE_URL}/${media.src}`} type="video/mp4" />
                                                        Your browser does not support the video tag.
                                                    </video>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </Slider>
                            </div>

                            {allMedia.length > 1 && (
                                <div className="thumbnail-slider">
                                    <Slider {...thumbnailSliderSettings}>
                                        {allMedia.map((media, idx) => (
                                            <div
                                                key={`thumb-${idx}`}
                                                className="thumb-item p-1"
                                                onClick={() => setCurrentImage(idx)}
                                            >
                                                {media.type === 'image' ? (
                                                    <img
                                                        src={`${BASE_URL}/${media.src}`}
                                                        className={`img-fluid rounded-2 ${currentImage === idx ? 'border border-primary' : ''}`}
                                                        alt={`Thumbnail ${idx + 1}`}
                                                        style={{
                                                            height: '80px',
                                                            width: '100%',
                                                            objectFit: 'cover',
                                                            cursor: 'pointer'
                                                        }}
                                                        onError={(e) => {
                                                            e.target.onerror = null;
                                                            e.target.src = '/placeholder-property.jpg';
                                                        }}
                                                    />
                                                ) : (
                                                    <div
                                                        className={`video-thumb rounded-2 bg-light d-flex align-items-center justify-content-center 
                                                            ${currentImage === idx ? 'border border-primary' : ''}`}
                                                        style={{
                                                            height: '80px',
                                                            width: '100%',
                                                            cursor: 'pointer'
                                                        }}
                                                    >
                                                        <i className="fas fa-play text-primary"></i>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </Slider>
                                </div>
                            )}
                        </div>

                        {/* Property Description */}
                        <div className="col-lg-5">
                            <div className="property-info-card card shadow-sm border-0 rounded-3 mb-4">
                                <div className="card-body p-4">
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        {/* Left Side: Property Type, Developer & Location */}
                                        <div>
                                            {/* Developer Name */}
                                            {property.profiles?.developer && (
                                                <div className="mb-2">
                                                    <span className="text-secondary fw-semibold" style={{ fontSize: '0.95rem' }}>
                                                        By <span className="text-dark">{property.profiles.developer}</span>
                                                    </span>
                                                    <h1 className="property-title text-dark-blue mb-1">
                                                        {property.profiles?.project_name
                                                            ?.split('_')
                                                            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                                                            .join(' ')}
                                                    </h1>
                                                    <div className="d-inline-block">
                                                        <h3 className="text-dark-yellow d-inline me-2 mb-0">
                                                            ₹{formatPrice(property.detail?.property_price)} Crores Onwards
                                                        </h3>
                                                        {property.detail?.price_per_sqft && (
                                                            <small className="text-muted d-inline">
                                                                ₹{formatPrice(property.detail.price_per_sqft)} per sq.ft
                                                            </small>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                            {/* Location Info */}
                                            <div className="mb-2">
                                                <h1 className="property-title h5 text-dark mb-1">
                                                    <i className="fas fa-map-marker-alt text-danger me-2"></i>
                                                    {property.locations?.locality}, {property.locations?.city}
                                                </h1>
                                                <small className="text-muted">
                                                    {property.locations?.sub_locality}, {property.locations?.project},
                                                    {property.locations?.located_inside}, {property.locations?.zone_type}
                                                </small>
                                            </div>
                                        </div>

                                        {/* Right Side: Price */}
                                        <div className="text-end">
                                            <div className="mb-2">
                                                <span className="badge bg-primary me-2">
                                                    {property.property_type} {property.category}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="property-highlights mb-4">
                                        <div className="row g-2">
                                            <div className="col-6 col-md-4">
                                                <div className="highlight-item p-2 text-center rounded-2 bg-light">
                                                    <div className="icon text-primary mb-1">
                                                        <i className="fas fa-bed fa-lg"></i>
                                                    </div>
                                                    <div className="text">
                                                        <small className="d-block text-muted">Bedrooms</small>
                                                        <strong>{property.profiles?.bedrooms || 'N/A'} BHK</strong>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-6 col-md-4">
                                                <div className="highlight-item p-2 text-center rounded-2 bg-light">
                                                    <div className="icon text-primary mb-1">
                                                        <i className="fas fa-ruler-combined fa-lg"></i>
                                                    </div>
                                                    <div className="text">
                                                        <small className="d-block text-muted">Carpet Area</small>
                                                        <strong>
                                                            {property.profiles?.carpet_area || 'N/A'} {property.profiles?.carpet_unit}
                                                        </strong>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-6 col-md-4">
                                                <div className="highlight-item p-2 text-center rounded-2 bg-light">
                                                    <div className="icon text-primary mb-1">
                                                        <i className="fas fa-building fa-lg"></i>
                                                    </div>
                                                    <div className="text">
                                                        <small className="d-block text-muted">Built-up</small>
                                                        <strong>
                                                            {property.profiles?.builtup_area || 'N/A'} {property.profiles?.builtup_unit}
                                                        </strong>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-6 col-md-4">
                                                <div className="highlight-item p-2 text-center rounded-2 bg-light">
                                                    <div className="icon text-primary mb-1">
                                                        <i className="fas fa-layer-group fa-lg"></i>
                                                    </div>
                                                    <div className="text">
                                                        <small className="d-block text-muted">Floor</small>
                                                        <strong>
                                                            {property.profiles?.property_floor || 'N/A'}/{property.profiles?.total_floors || 'N/A'}
                                                        </strong>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-6 col-md-4">
                                                <div className="highlight-item p-2 text-center rounded-2 bg-light">
                                                    <div className="icon text-primary mb-1">
                                                        <i className="fas fa-calendar-alt fa-lg"></i>
                                                    </div>
                                                    <div className="text">
                                                        <small className="d-block text-muted">Age</small>
                                                        <strong>{property.profiles?.age || 'N/A'} years</strong>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-6 col-md-4">
                                                <div className="highlight-item p-2 text-center rounded-2 bg-light">
                                                    <div className="icon text-primary mb-1">
                                                        <i className="fas fa-compass fa-lg"></i>
                                                    </div>
                                                    <div className="text">
                                                        <small className="d-block text-muted">Facing</small>
                                                        <strong>{property.amenity?.property_facing || 'N/A'}</strong>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="property-details mb-4">
                                        <h5 className="section-title mb-3">Details</h5>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <ul className="list-unstyled">
                                                    <li className="mb-2">
                                                        <strong>Status:</strong> {property.profiles?.availability?.replace(/_/g, ' ') || 'N/A'}
                                                    </li>
                                                    <li className="mb-2">
                                                        <strong>Ownership:</strong> {property.detail?.ownership || 'N/A'}
                                                    </li>
                                                    <li className="mb-2">
                                                        <strong>Transaction:</strong> {property.detail?.transaction_type || 'N/A'}
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="col-md-6">
                                                <ul className="list-unstyled">
                                                    <li className="mb-2">
                                                        <strong>Maintenance:</strong> ₹{property.detail?.maintenance || '0'} {property.detail?.maintenance_days}
                                                    </li>
                                                    <li className="mb-2">
                                                        <strong>Bathrooms:</strong> {property.profiles?.bathrooms || 'N/A'}
                                                    </li>
                                                    <li className="mb-2">
                                                        <strong>Balconies:</strong> {property.profiles?.balconies || 'N/A'}
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="d-grid gap-2 d-md-flex">
                                        <button className="btn btn-primary me-md-2">
                                            <i className="fas fa-phone-alt me-2"></i> Contact Owner
                                        </button>
                                        <button className="btn btn-outline-secondary">
                                            <i className="fas fa-share-alt me-2"></i> Share
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Tabs and Content */}
                        <div className="col-12 mt-4">
                            <div className="sticky-tabs-container">
                                <ul className="nav nav-tabs nav-tabs-custom" id="propertyTabs" role="tablist">
                                    {tabs.map((tab) => (
                                        <li className="nav-item" role="presentation" key={tab.id}>
                                            <button
                                                className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                                                onClick={() => handleTabClick(tab.id)}
                                                type="button"
                                            >
                                                {tab.label}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* All content sections visible by default */}
                            <div className="tab-content-visible">
                                {/* Overview Section */}
                                <section
                                    id="overview"
                                    ref={el => tabRefs.current['overview'] = el}
                                    className="section-content"
                                >
                                    <div className="row mt-4">
                                        <div className="col-md-5">
                                            <div className="description-box overview-container">
                                                <div className="visual-showcase mb-4">
                                                    <span className="visual-showcase-text">V I E W</span>
                                                    <h2>Visual Showcase</h2>
                                                </div>

                                                <h3 className="project-title">
                                                    {formatProjectName(property.profiles?.project_name)}
                                                </h3>

                                                <p className="project-description">
                                                    {property.profiles?.developer && (
                                                        <span className="developer-name">{property.profiles.developer}, </span>
                                                    )}
                                                    {property.detail?.description || 'No description available.'}
                                                </p>

                                                <button className="btn brochure-btn">
                                                    ENQUIRE NOW
                                                </button>
                                            </div>
                                        </div>

                                        {/* Right side - Image gallery with Fancybox */}
                                        <div className="col-md-7">
                                            <div className="image-gallery">
                                                {/* First Row: 2 Large Images */}
                                                <div className="row mb-3">
                                                    {galleryImages.slice(0, 2).map((img, index) => (
                                                        <div className="col-6 mb-3" key={index}>
                                                            <a
                                                                href={`${BASE_URL}/${img}`}
                                                                data-fancybox="gallery"
                                                                data-caption={`Property image ${index + 1}`}
                                                                className="card shadow-sm border-0 h-100"
                                                            >
                                                                <div className="overflow-hidden rounded-3">
                                                                    <img
                                                                        src={`${BASE_URL}/${img}`}
                                                                        className="img-fluid w-100"
                                                                        alt={`Project view ${index + 1}`}
                                                                        style={{
                                                                            height: "200px",
                                                                            objectFit: "cover",
                                                                            transition: "transform 0.3s ease-in-out",
                                                                        }}
                                                                        onMouseOver={(e) =>
                                                                            (e.currentTarget.style.transform = "scale(1.05)")}
                                                                        onMouseOut={(e) =>
                                                                            (e.currentTarget.style.transform = "scale(1)")}
                                                                    />
                                                                </div>
                                                            </a>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Second Row: 4 Small Images */}
                                                <div className="row">
                                                    {galleryImages.slice(2, 6).map((img, index) => (
                                                        <div className="col-3 mb-3" key={index}>
                                                            <a
                                                                href={`${BASE_URL}/${img}`}
                                                                data-fancybox="gallery"
                                                                data-caption={`Property image ${index + 3}`}
                                                                className="card shadow-sm border-0 h-100"
                                                            >
                                                                <div className="overflow-hidden rounded-2">
                                                                    <img
                                                                        src={`${BASE_URL}/${img}`}
                                                                        className="img-fluid w-100"
                                                                        alt={`Project view ${index + 3}`}
                                                                        style={{
                                                                            height: "100px",
                                                                            objectFit: "cover",
                                                                            transition: "transform 0.3s ease-in-out",
                                                                        }}
                                                                        onMouseOver={(e) =>
                                                                            (e.currentTarget.style.transform = "scale(1.05)")}
                                                                        onMouseOut={(e) =>
                                                                            (e.currentTarget.style.transform = "scale(1)")}
                                                                    />
                                                                </div>
                                                            </a>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Hidden Remaining Images for Fancybox Carousel */}
                                                <div style={{ display: "none" }}>
                                                    {galleryImages.slice(6).map((img, index) => (
                                                        <a
                                                            key={index}
                                                            href={`${BASE_URL}/${img}`}
                                                            data-fancybox="gallery"
                                                            data-caption={`Property image ${index + 7}`}
                                                        >
                                                            <img
                                                                src={`${BASE_URL}/${img}`}
                                                                alt={`Hidden image ${index + 7}`}
                                                            />
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Amenities Section */}
                                <section
                                    id="amenities"
                                    ref={el => tabRefs.current['amenities'] = el}
                                    className="section-content mt-5"
                                >
                                    <div className="card shadow-sm border-0 rounded-3">
                                        <div className="card-body p-4">
                                            <h5 className="section-title mb-4">Amenities & Features</h5>
                                            <div className="row">
                                                {property.amenity?.amenities && (
                                                    <div className="col-md-6 mb-3">
                                                        <h6 className="sub-title">Amenities</h6>
                                                        <ul className="amenities-list">
                                                            {safeJSONParse(property.amenity.amenities).map((item, index) => (
                                                                <li key={`amenity-${index}`} className="mb-2">
                                                                    <i className="fas fa-check-circle text-success me-2"></i>
                                                                    {item}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                                {property.amenity?.property_features && (
                                                    <div className="col-md-6 mb-3">
                                                        <h6 className="sub-title">Features</h6>
                                                        <ul className="amenities-list">
                                                            {safeJSONParse(property.amenity.property_features).map((item, index) => (
                                                                <li key={`feature-${index}`} className="mb-2">
                                                                    <i className="fas fa-check-circle text-success me-2"></i>
                                                                    {item}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Localities Section */}
                                <section
                                    id="localities"
                                    ref={el => tabRefs.current['localities'] = el}
                                    className="section-content mt-5"
                                >
                                    <div className="card shadow-sm border-0 rounded-3">
                                        <div className="card-body p-4">
                                            <h5 className="section-title mb-4">Location Advantages</h5>
                                            {property.amenity?.location_advantages && (
                                                <ul className="amenities-list">
                                                    {safeJSONParse(property.amenity.location_advantages).map((item, index) => (
                                                        <li key={`advantage-${index}`} className="mb-2">
                                                            <i className="fas fa-check-circle text-success me-2"></i>
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </section>

                                {/* Floorplans Section */}
                                <section
                                    id="floorplans"
                                    ref={el => tabRefs.current['floorplans'] = el}
                                    className="section-content mt-5"
                                >
                                    <div className="card shadow-sm border-0 rounded-3">
                                        <div className="card-body p-4">
                                            <h2 className="section-title mb-4">Floor Plans</h2>
                                            <p>Floor plans will be displayed here.</p>
                                        </div>
                                    </div>
                                </section>

                                {/* Related Projects Section */}
                                <section
                                    id="related"
                                    ref={el => tabRefs.current['related'] = el}
                                    className="section-content mt-5"
                                >
                                    <div className="card shadow-sm border-0 rounded-3">
                                        <div className="card-body p-4">
                                            <h2 className="section-title mb-4">Related Projects</h2>
                                            <p>Related projects will be displayed here.</p>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PropertyDetails;