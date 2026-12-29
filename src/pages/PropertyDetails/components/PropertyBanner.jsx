import React from 'react';
import { BASE_URL } from '../../../utils/constants';

const PropertyBanner = ({ bannerImage}) => {
    return (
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
    );
};

export default PropertyBanner;