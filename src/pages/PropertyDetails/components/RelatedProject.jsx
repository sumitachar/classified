import React, { useEffect, useState } from "react";
import PropertySlider from "../../../components/propertySlider/PropertySlider";
import {
  fetchHomeSliderProperties,
  fetchRelatedProject,
} from "../../../api/homePage";
import { BASE_URL } from "../../../utils/constants";
import { useParams } from "react-router-dom";

const RelatedProject = () => {
  const { id } = useParams();
  const [propertyData, setPropertyData] = useState([]);

  useEffect(() => {
    const loadProperties = async () => {
      try {
        const data = await fetchRelatedProject(id);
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
      } catch (err) {
        console.error("Error fetching properties:", err);
      }
    };

    loadProperties();
  }, []);

  return (
    <section className="main_project_section body_margin mt-0 body_padding">
      <div className="container">
        <div className="heading">
          <div className="spec-header text-center">
            <h2 className="spec-title">
              Related Properties
              <span className="spec-title_after"></span>
            </h2>
          </div>
        </div>
      </div>

      <PropertySlider propertyData={propertyData} />
    </section>
  );
};

export default RelatedProject;
