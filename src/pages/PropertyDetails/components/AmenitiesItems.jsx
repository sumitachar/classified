
import React, { useEffect, useState } from "react";
import "../property.css";
import { 
  FaTools, 
  FaTint, 
  FaShieldAlt, 
  FaParking, 
  FaCompass, 
  FaTree, 
  FaPhoneAlt, 
  FaArrowsAltV, // Replaced FaElevator with FaArrowsAltV
  FaRulerVertical, 
  FaLightbulb, 
  FaGasPump, 
  FaWifi, 
  FaSnowflake, 
  FaFilter, 
  FaPaintRoller, 
  FaLeaf, 
  FaSun, 
  FaWind, 
  FaExpand, 
  FaWater, 
  FaShoppingCart, 
  FaDumbbell, 
  FaSwimmingPool, 
  FaUsers, 
  FaUserShield, 
  FaDoorOpen, 
  FaTrashAlt, 
  FaBan, 
  FaCloudRain, 
  FaUniversity, 
  FaHome, 
  FaCity, 
  FaFaucet, 
  FaTintSlash, 
  FaRoad, 
  FaEllipsisH, 
  FaDoorClosed, 
  FaMapMarkerAlt, 
  FaPaw, 
  FaWheelchair, 
  FaSubway, 
  FaSchool, 
  FaHospital, 
  FaShoppingBasket, 
  FaTrain, 
  FaPlane, 
  FaStore 
} from "react-icons/fa";

const AmenitiesItems = ({ ItemsValue }) => {
  const [amenities, setAmenities] = useState([]);

  // Define iconMapping outside useEffect to make it accessible in JSX
  const iconMapping = {
    "Maintenance Staff": FaTools,
    "Water Storage": FaTint,
    "Security/Fire Alarm": FaShieldAlt,
    "Visitor Parking": FaParking,
    "Feng Shui/Vaastu Compliant": FaCompass,
    "Park": FaTree,
    "Intercom Facility": FaPhoneAlt,
    "Lift(s)": FaArrowsAltV, // Updated to FaArrowsAltV
    "High Ceiling Height": FaRulerVertical,
    "False Ceiling Lighting": FaLightbulb,
    "Piped-gas": FaGasPump,
    "Internet/wi-fi connectivity": FaWifi,
    "Centrally Air Conditioned": FaSnowflake,
    "Water purifier": FaFilter,
    "Recently Renovated": FaPaintRoller,
    "Private Garden/Terrace": FaLeaf,
    "Natural Light": FaSun,
    "Airy Rooms": FaWind,
    "Spacious Interiors": FaExpand,
    "Water softening plant": FaWater,
    "Shopping Centre": FaShoppingCart,
    "Fitness Centre/GYM": FaDumbbell,
    "Swimming Pool": FaSwimmingPool,
    "Club house/Community Center": FaUsers,
    "Security Personnel": FaUserShield,
    "Separate entry for servant room": FaDoorOpen,
    "Waste Disposal": FaTrashAlt,
    "No open drainage around": FaBan,
    "Rain Water Harvesting": FaCloudRain,
    "Bank Attached Property": FaUniversity,
    "Low Density Society": FaHome,
    "Municipal corporation": FaCity,
    "Borewell/Tank": FaFaucet,
    "24*7 Water": FaTintSlash,
    "Pool": FaSwimmingPool,
    "Park/Garden": FaTree,
    "Club": FaUsers,
    "Main Road": FaRoad,
    "Others": FaEllipsisH,
    "In a gated society": FaDoorClosed,
    "Corner Property": FaMapMarkerAlt,
    "Pet Friendly": FaPaw,
    "Wheelchair friendly": FaWheelchair,
    "Close to Metro Station": FaSubway,
    "Close to School": FaSchool,
    "Close to Hospital": FaHospital,
    "Close to Market": FaShoppingBasket,
    "Close to Railway Station": FaTrain,
    "Close to Airpot": FaPlane,
    "Close to Mall": FaStore,
    "Close to Highway": FaRoad,
  };

  useEffect(() => {
    if (!ItemsValue || typeof ItemsValue !== "object") {
      setAmenities([]);
      return;
    }

    const keysToMerge = [
      "amenities",
      "property_features",
      "society_features",
      "additional_features",
      "water_source",
      "overlooking",
      "other_features",
      "location_advantages",
      "power_backup",
      "property_facing",
      "flooring_type",
    ];

    const mergedArray = keysToMerge.flatMap((key) => {
      const value = ItemsValue[key];
      if (!value) return [];
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        return [value];
      }
    });

    setAmenities(mergedArray);
  }, [ItemsValue]);

  return (
    <div className="amenities-container">
      <div className="heading">
        <div className="spec-header text-center">
          <h2 className="spec-title mb-4">
            Amenities
            <span className="spec-title_after"></span>
          </h2>
        </div>
      </div>
      <div className="amenities-grid">
        {amenities.map((item, index) => {
          const IconComponent = iconMapping[item] || FaEllipsisH;
          return (
            <div
              key={index}
              className="amenity-card"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className="item-number">
                <IconComponent className="fa-2xl amenity-icon" />
              </span>
              <span className="item-name">{item}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AmenitiesItems;
