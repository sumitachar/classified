import React, { useEffect, useState } from "react";
import PropertySlider from "../../../components/propertySlider/PropertySlider";
import { fetchHomeSliderProperties } from "../../../api/homePage";
import { BASE_URL } from "../../../utils/constants";

const ProximiyProject = () => {
  const [propertyData, setPropertyData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadProperties = async () => {
      try {
        const data = await fetchHomeSliderProperties("nearby");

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
            looking_type: `${property.looking_type}`,
            slug: property?.profiles?.slug,
            type: propertyType,
            price: price,
            location: location,
            image: imageSrc,
            paymentPlan: "25 : 25 : 25 : 25",
            bedrooms: property.profiles?.bedrooms || "N/A",
            bathrooms: property.profiles?.bathrooms || "N/A",
            area: property.profiles?.carpet_area
              ? `${property.profiles.carpet_area} ${
                  property.profiles.carpet_unit || "sqft"
                }`
              : "Area not specified",
            transactionType:
              property.looking_type === "rent" ? "For Rent" : "For Sale",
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
  }, []);

  if (error) {
    return (
      <div className="text-center py-10 text-red-600">
        Error loading properties: {error}
      </div>
    );
  }

  return (
    <section className="proximiy_projects_main body_margin mt-0 body_padding">
      <div className="container">
        <div className="heading">
          <div className="heading_style" data-border-content="Proximity">
            <span className="span_text">
              <span>Proximity</span>
            </span>
            <h2 className="text-uppercase">Nearby Properties</h2>
          </div>
          <p className="max_w_p text-white">
            Discover properties closest to your current or preferred location.
          </p>
        </div>
      </div>

      <PropertySlider
        propertyData={propertyData}
        key="proximity-slider"
        totalSlides={5}
        showViewAll={false}
      />
    </section>
  );
};

export default ProximiyProject;
