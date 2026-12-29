import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  useCallback,
} from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { UserContext } from "../../context/userContext";
import SearchTabs from "../Home/components/SearchTabs";
import "@/css/style.css";
import "./filter.css";
import { fetchFilteredProperties } from "../../api/homePage";
import { BASE_URL } from "../../utils/constants";
import EnqueryModal from "../../components/Modal/EnqueryModal";

const FilteredProperties = () => {
  const [searchParams] = useSearchParams();
  const [showModal, setShowModal] = useState(false);
  const { setActiveTab, setFilterValues, setIsSearchPage } =
    useContext(UserContext);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState(null);
  const loaderRef = useRef(null);
  const observerRef = useRef(null);
  const isFetchingRef = useRef(false);
  const navigate = useNavigate();

  // Set search page on mount/unmount
  useEffect(() => {
    setIsSearchPage(true);
    return () => setIsSearchPage(false);
  }, [setIsSearchPage]);

  const handleCardClick = (id) => {
    console.log("handleCardClick", id);
    const storedIds = JSON.parse(
      localStorage.getItem("viewedProperties") || "[]"
    );
    navigate(`/property/${id}`);
    if (!storedIds.includes(id)) {
      const updatedIds = [id, ...storedIds].slice(0, 10);
      localStorage.setItem("viewedProperties", JSON.stringify(updatedIds));
    }
  };
  // Reset when filters change
  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) setActiveTab(tab);

    const initialFilters = {};
    searchParams.forEach((value, key) => {
      try {
        initialFilters[key] = value.includes(",")
          ? value.split(",")
          : JSON.parse(value);
      } catch {
        initialFilters[key] = value;
      }
    });

    setFilterValues((prev) => ({ ...prev, ...initialFilters }));
    setProperties([]);
    setPage(1);
    setHasMore(true);
    setError(null);
  }, [searchParams, setActiveTab, setFilterValues]);

  // Fetch properties function
  const fetchProperties = useCallback(async () => {
    if (isFetchingRef.current || !hasMore) return;

    isFetchingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const newData = await fetchFilteredProperties(page);

      if (!Array.isArray(newData)) {
      }

      if (newData.length === 0) {
        setHasMore(false);
      } else {
        const transformedData = newData.map((property) => ({
          id: property.id,
          title: property.profiles?.project_name || "Untitled Property",
          looking_type: `${property.looking_type || ""}`,
          type: `${property.property_type || ""} ${
            property.category || ""
          }`.trim(),
          price: property.detail?.property_price
            ? `₹${property.detail.property_price}${
                property.looking_type === "rent" ? "/month" : ""
              }`
            : "Price not available",
          location: property.locations
            ? `${property.locations.locality || ""}, ${
                property.locations.city || ""
              }`.trim()
            : "Location not specified",
          image: property.media?.file_path
            ? `${BASE_URL}/${property.media.file_path}`
            : "/assets/images/property-box-1.jpg",
          bedrooms: property.profiles?.bedrooms || "N/A",
          bathrooms: property.profiles?.bathrooms || "N/A",
          area: property.profiles?.carpet_area
            ? `${property.profiles.carpet_area} ${
                property.profiles.carpet_unit || "sqft"
              }`
            : "Area not specified",
          transactionType:
            property.looking_type === "rent" ? "For Rent" : "For Sale",
        }));

        setProperties((prev) => [...prev, ...transformedData]);
      }
    } catch (err) {
      console.error("Error fetching properties:", err);
      setError(err.message);
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
    }
  }, [page, searchParams, hasMore]);

  // Fetch properties when page changes
  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  // Setup intersection observer
  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !isFetchingRef.current) {
          setPage((prev) => prev + 1);
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0.1,
      }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    observerRef.current = observer;

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasMore]);

  return (
    <>
      <section className="position-relative">
        <div className="main_banner inner_banner">
          <figure>
            <img
              src="assets/images/banner-01.jpg"
              alt="Property"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/placeholder-property.jpg";
              }}
            />
          </figure>
          <div className="inner_banner_text">
            <ul>
              <li>
                <span>Property Details</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <div style={{ marginTop: "6rem" }}>
        <SearchTabs />
      </div>

      <div className="container-fluid mt-2 p-2 p-md-5">
        {error && (
          <div className="alert alert-danger">
            Error loading properties: {error}
          </div>
        )}
        {/* <div className="container"> */}
          <div className="row gx-4 gy-5">
            {properties.map((property) => (
              <div key={property.id} className="custom-col mb-4">
                <div className="property-card">
                  <div className="image-container">
                    <img
                      src={property.image}
                      alt={property.title}
                      onError={(e) => {
                        e.target.src = "/assets/images/property-box-1.jpg";
                      }}
                    />
                    <div className="new-label">
                      <span className="new-text">{property.looking_type}</span>
                      <span className="launch-text">
                        {property.type?.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="details">
                    <h3 className="title">{property.title}</h3>
                    <p className="subtext">{property.type}</p>
                    <p className="price">{property.price}</p>
                    <p className="location">
                      <i className="fa-solid fa-location-dot"></i>{" "}
                      {property.location}
                    </p>
                    <div className="buttons">
                      <button
                        className="btn interested website-button"
                        onClick={() => setShowModal(true)}
                      >
                        <i className="bx bxs-heart"></i> INTERESTED
                      </button>
                      <button
                        className="btn view-more"
                        onClick={() => handleCardClick(property.id)}
                      >
                        <i className="fa-solid fa-eye"></i> VIEW MORE
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        {/* </div> */}

        <div ref={loaderRef} className="text-center my-4">
          {loading && (
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          )}
          {!hasMore && properties.length > 0 && (
            <p className="text-muted">No more properties to load</p>
          )}
          {!hasMore && properties.length === 0 && !loading && (
            <p className="text-muted">
              No properties found matching your criteria
            </p>
          )}
        </div>
        <EnqueryModal isOpen={showModal} onClose={() => setShowModal(false)} />
      </div>
    </>
  );
};

export default FilteredProperties;
