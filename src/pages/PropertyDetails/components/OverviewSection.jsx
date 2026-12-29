// components/OverviewSection.jsx

import React, { useEffect, useState } from 'react';
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { BASE_URL } from '../../../utils/constants';
import EnqueryModal from '../../../components/Modal/EnqueryModal';

const OverviewSection = ({ property }) => {
    const [showModal, setShowModal] = useState(false);

    const galleryImages = property.medias
        ?.filter(media => media.file_type === 'photo')
        .map(media => media.file_path) || [];

    const formatProjectName = (name) => {
        if (!name) return '';
        return name.split('_')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    // useEffect(() => {
    //     const intervalId = setInterval(() => {
    //         setShowModal(true);
    //     }, 60000); // 3 minutes = 180,000 ms

    //     return () => clearInterval(intervalId); // Cleanup on unmount
    // }, []);

    return (

        <div className="row mt-4">
            <div className="col-lg-5 order-2 order-lg-1 ">
                <div className="description-box overview-container">
                    <div className="visual-showcase mb-4">
                        <span className="visual-showcase-text">V I E W</span>
                        <h2>Visual Showcase</h2>
                    </div>

                    <h3 className="project-title">
                        {formatProjectName(property?.profiles?.project_name)}
                    </h3>

                    <p className="project-description">
                        {property.profiles?.developer && (
                            <span className="developer-name">{property?.profiles?.developer}, </span>
                        )}
                        {property?.detail?.description || 'No description available.'}
                    </p>

                    <button
                        className="btn  website-button"
                        onClick={() => setShowModal(true)}
                    >
                        ENQUIRE NOW
                    </button>

                    <EnqueryModal isOpen={showModal} onClose={() => setShowModal(false)} />
                </div>
            </div>

            <div className="col-lg-7 order-1 order-lg-2">
                <div className="image-gallery">
                    <div className="row mb-3">
                        {galleryImages.slice(0, 2).map((img, index) => (
                            <div className="col-sm-6 mb-3" key={index}>
                                <a
                                    href={`${BASE_URL}/${img}`}
                                    data-fancybox="gallery"
                                    data-caption={`Property image ${index + 1}`}
                                    className="card shadow-sm border-0 h-100"
                                >
                                    <div className="overflow-hidden rounded-3">
                                        <img
                                            src={`${BASE_URL}/${img}`}
                                            className="img-fluid w-100 gallerySecondRow"
                                            alt={`Project view ${index + 1}`}
                                            style={{
                                                height: "200px",
                                                objectFit: "cover",
                                                transition: "transform 0.3s ease-in-out",
                                            }}
                                            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                                            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                                        />
                                    </div>
                                </a>
                            </div>
                        ))}
                    </div>

                    <div className="row">
                        {galleryImages.slice(2, 6).map((img, index) => (
                            <div className="col-sm-3 mb-3" key={index}>
                                <a
                                    href={`${BASE_URL}/${img}`}
                                    data-fancybox="gallery"
                                    data-caption={`Property image ${index + 3}`}
                                    className="card shadow-sm border-0 h-100"
                                >
                                    <div className="overflow-hidden rounded-2">
                                        <img
                                            src={`${BASE_URL}/${img}`}
                                            className="img-fluid w-100 gallerySecondRow"
                                            alt={`Project view ${index + 3}`}
                                            style={{
                                                height: "100px",
                                                objectFit: "cover",
                                                transition: "transform 0.3s ease-in-out",
                                            }}
                                            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                                            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                                        />
                                    </div>
                                </a>
                            </div>
                        ))}
                    </div>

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
    );
};

export default OverviewSection;
