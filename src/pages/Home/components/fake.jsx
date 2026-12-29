import React, { useState, useRef, useEffect } from "react";

const filterOptions = [
  "Flat/Apartment",
  "Independent/Builder Floor",
  "Independent House/Villa",
  "Residential Land",
  "1 RK / Studio Apartment",
  "Farm House",
  "Serviced Apartments",
  "Other",
];

const extraFilters = ["budget", "bedroom", "construction", "posted"];

const SearchBar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("buy");
  const [selectedFilters, setSelectedFilters] = useState([...filterOptions]);
  const [activeFilterTab, setActiveFilterTab] = useState("budget");

  const dropdownRef = useRef(null);
  const menuRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const toggleFilter = (option) => {
    setSelectedFilters((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setSelectedFilters([...filterOptions]);
    setIsDropdownOpen(false);
  };

  const handleFilterTabClick = (tab) => {
    setActiveFilterTab(tab);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, []);


  return (
    <section className="search-bar mx-auto">
      <div className="search-container">
        <ul className="nav nav-tabs" id="searchTabs" role="tablist">
          {[
            { id: "buy", label: "Buy" },
            { id: "rent", label: "Rent" },
            { id: "new-launch", label: "New Launch" },
            { id: "pg", label: "PG / Co-living" },
            { id: "commercial", label: "Commercial" },
            { id: "plots", label: "Plots/Land" },
            { id: "projects", label: "Projects" },
          ].map((tab) => (
            <li className="nav-item" role="presentation" key={tab.id}>
              <button
                className={`nav-link ${activeTab === tab.id ? "active" : ""}`}
                id={`${tab.id}-tab`}
                type="button"
                role="tab"
                onClick={() => handleTabClick(tab.id)}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        {(activeTab === "buy" || activeTab === "rent") && (
          <div className="search-box">
            <div ref={dropdownRef}>
              <button
                className="dropdown-toggle custom-select propertyDropdown"
                onClick={toggleDropdown}
              >
                All Residential
              </button>
            </div>
            <input
              type="text"
              className="search-input"
              placeholder='Search "3 BHK for sale in Mumbai"'
            />
            <div className="icon-group">
              <i className="fa fa-crosshairs"></i>
              <i className="fa fa-microphone"></i>
            </div>
            <button className="search-btn">Search</button>
          </div>
        )}

        {isDropdownOpen && (
          <div
            ref={menuRef}
            className="main_checkbox_input_filter propertyDropdownMenu"
          >
            <div className="dropdown-content">
              {filterOptions.map((option) => (
                <label key={option}>
                  <input
                    type="checkbox"
                    checked={selectedFilters.includes(option)}
                    onChange={() => toggleFilter(option)}
                  />
                  {option}
                </label>
              ))}
            </div>
            <div className="dropdown-footer">
              <a href="#" className="click_here">
                Click here
              </a>{" "}
              for commercial properties
              <span
                className="clear-btn"
                onClick={() => setSelectedFilters([])}
              >
                Clear
              </span>
            </div>

            {/* Extra Filters Section */}
            <div className="last_btn_footer_filter">
              <ul className="tabs d-flex align-items-center gap-2" id="filterTabs">
                {extraFilters.map((tab) => (
                  <li
                    key={tab}
                    className={`tab-item dropdown-toggle custom-select cursor-pointer ${activeFilterTab === tab ? "active" : ""
                      }`}
                    onClick={() => handleFilterTabClick(tab)}
                  >
                    {tab === "budget"
                      ? "Budget"
                      : tab === "bedroom"
                        ? "Bedroom"
                        : tab === "construction"
                          ? "Construction Status"
                          : "Posted By"}
                  </li>
                ))}
              </ul>

              {activeFilterTab === "budget" && (
                <div className="tab-content" style={{ marginTop: 20 }}>
                  <p className="tab-title">Select Price Range</p>
                  <div className="slider-container">
                    <div id="price-range"></div>
                    <div className="slider-labels">
                      <span id="min-price">0</span>
                      <span id="max-price">100+ Crore</span>
                    </div>
                  </div>
                </div>
              )}

              {activeFilterTab === "bedroom" && (
                <div className="tab-content" style={{ marginTop: 20 }}>
                  <p className="tab-title mb-1">Number of Bedrooms</p>
                  <div className="options">
                    {["1 RK/1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"].map(
                      (item) => (
                        <button key={item} className="option custom-select">
                          + {item}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {activeFilterTab === "construction" && (
                <div className="tab-content" style={{ marginTop: 20 }}>
                  <p className="tab-title mb-1">Construction Status</p>
                  <div className="options">
                    {["New Launch", "Under Construction", "Ready to Move"].map(
                      (item) => (
                        <button key={item} className="option custom-select">
                          + {item}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {activeFilterTab === "posted" && (
                <div className="tab-content" style={{ marginTop: 20 }}>
                  <p className="tab-title mb-1">Posted By</p>
                  <div className="options">
                    {["Owner", "Builder", "Dealer"].map((item) => (
                      <button key={item} className="option custom-select">
                        + {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SearchBar;


