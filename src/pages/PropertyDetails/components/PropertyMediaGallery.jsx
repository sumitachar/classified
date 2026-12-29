import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { BASE_URL } from '../../../utils/constants';

const PropertyMediaGallery = ({ 
    allMedia, 
    currentImage, 
    setCurrentImage, 
    mainSliderSettings, 
    thumbnailSliderSettings 
}) => {
    return (
        <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="main-slider mb-3">
                <Slider {...mainSliderSettings}>
                    {allMedia.map((media, idx) => (
                        <div 
                            key={`media-${idx}`} 
                            className="slider-item"
                            style={{ minHeight: '400px' }} // ✅ Fixed min height
                        >
                            {media.type === 'image' ? (
                                <img
                                    src={`${BASE_URL}/${media.src}`}
                                    className="img-fluid rounded-3 w-100 h-100"
                                    alt={`Property ${idx + 1}`}
                                    style={{
                                        objectFit: 'cover',
                                        minHeight: '400px', 
                                    }}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = '/placeholder-property.jpg';
                                    }}
                                />
                            ) : (
                                <div 
                                    className="video-wrapper rounded-3"
                                    style={{ minHeight: '400px' }} 
                                >
                                    <video
                                        controls
                                        className="img-fluid w-100 h-100"
                                        style={{ objectFit: 'cover' }}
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
    );
};

export default PropertyMediaGallery;
