import React, { useState, useEffect } from 'react';
import "@/css/style.css";
import "../home.css";
import PropertySlider from '../../../components/propertySlider/PropertySlider';
import { fetchHomeSliderProperties } from "../../../api/homePage";
import { BASE_URL } from "../../../utils/constants";

const TrandingProject = () => {
    const [activeTab, setActiveTab] = useState('just_launched');
    const [propertyData, setPropertyData] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const loadProperties = async () => {
            try {
                const data = await fetchHomeSliderProperties("trending", activeTab);
                if (!isMounted) return;

                const transformedData = data.map((property) => {
                    const propertyType = `${property.property_type} ${property.category}`;
                    const location = property.locations
                        ? `${property.locations.locality}, ${property.locations.city}`
                        : "Location not specified";

                    const pricePrefix = "₹";
                    const priceSuffix = property.looking_type === "rent" ? "/month" : "";
                    const price = property.detail?.property_price
                        ? `${pricePrefix}${property.detail.property_price}${priceSuffix}`
                        : "Price not available";

                    const imageSrc = property.media?.file_path
                        ? `${BASE_URL}/${property.media.file_path}`
                        : "/assets/images/property-box-1.jpg";

                    return {
                        id: property.id,
                        title: `${property.profiles?.project_name}`,
                        looking_type:`${property.looking_type}`,
                        slug: property?.profiles?.slug,
                        type: propertyType,
                        price,
                        location,
                        image: imageSrc,
                        bedrooms: property.profiles?.bedrooms || "N/A",
                        bathrooms: property.profiles?.bathrooms || "N/A",

                        area: property.profiles?.carpet_area
                            ? `${property.profiles.carpet_area} ${property.profiles.carpet_unit || "sqft"}`
                            : "Area not specified",
                        transactionType: property.looking_type === "rent" ? "For Rent" : "For Sale",
                    };
                });

                setPropertyData(transformedData);
                setError(null);
            } catch (err) {
                if (isMounted) {
                    setError(err.message || "Something went wrong");
                    setPropertyData([]);
                }
            }
        };

        loadProperties();

        return () => {
            isMounted = false;
        };
    }, [activeTab]);

    const handleTabClick = (tabName) => setActiveTab(tabName);

    if (error) {
        return (
            <div className="text-center py-10 text-red-600">
                Error loading properties: {error}
            </div>
        );
    }

    return (
        <section className="trending_projects_main body_padding pt-0">
            <img src="/assets/images/trending-properties-bg.webp" alt="Trending Background" className="bg_image_main" />
            <div className="main_trending_projects_wrapper">
                <div className="container">
                    <div className="heading">
                        <div className="heading_style" data-border-content="Tranding">
                            <span className="span_text">
                                <span>Tranding</span>
                            </span>
                            <h2 className="text-uppercase">Projects</h2>
                        </div>
                        <p className="max_w_p">
                            Explore trending real estate projects across categories including just launched, premium, and more.
                        </p>
                    </div>

                    <div className="click_tabs">
                        <div className="tab">
                            {[
                                { key: 'just_launched', icon: 'fa-star', label: 'Just Launched' },
                                { key: 'hot', icon: 'fa-fire', label: 'Hot' },
                                { key: 'premium', icon: 'fa-gem', label: 'Premium' },
                                { key: 'ultra_luxury', icon: 'fa-crown', label: 'Ultra-Luxury' },
                                { key: 'ready_to_move', icon: 'fa-home', label: 'Ready-to-Move' },
                                { key: 'affordable', icon: 'fa-dollar-sign', label: 'Affordable' },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    className={`tablinks ${activeTab === tab.key ? 'active' : ''}`}
                                    onClick={() => handleTabClick(tab.key)}
                                >
                                    <i className={`fas ${tab.icon}`}></i> {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-fluid px-0">
                {/* <div className="container px-0"> */}
                   
                        <PropertySlider propertyData={propertyData} key={activeTab} />
                  
                {/* </div> */}
            </div>
        </section>
    );
};

export default TrandingProject;
