import React, { useState, useRef, useEffect } from "react";
import "../home.css";
import SearchComponent from "../../../components/Search/SearchComponent";
import DropdownMenuComponent from "../../../components/Search/DropdownMenuComponent";
import ExtraFiltersComponent from "../../../components/Search/ExtraFiltersComponent";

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


const SearchBar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("buy");
    const [selectedFilters, setSelectedFilters] = useState(filterOptions);
    const [activeFilter, setActiveFilter] = useState(null);
    const [searchInput, setSearchInput] = useState("");
    const [filterValues, setFilterValues] = useState({
        priceRange: 0,
        bedrooms: [],
        construction: [],
        postedBy: [],
    });

    const dropdownRef = useRef(null);
    const menuRef = useRef(null);

    const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
        setSelectedFilters(filterOptions);
        setActiveFilter(null);
        setIsDropdownOpen(false);
    };

    const handleFilterClick = (filter) => {
        setActiveFilter(activeFilter === filter ? null : filter);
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
                <a href="#mobile_filter" data-fancybox className="d-md-none d-block a_btn text-center">
                    Show Filters
                </a>

                <div className="d-md-block d-none">
                    {/* Tab navigation */}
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
                            <li className="nav-item" key={tab.id}>
                                <button
                                    className={`nav-link ${activeTab === tab.id ? "active" : ""}`}
                                    onClick={() => handleTabClick(tab.id)}
                                >
                                    {tab.label}
                                    {tab.id === "new-launch" && <span className="red-dot"></span>}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Search Area */}
                    {(activeTab === "buy" || activeTab === "rent" || activeTab === "pg") && (
                        <div className="search-box">
                            <div ref={dropdownRef}>
                                <button
                                    className="dropdown-toggle custom-select propertyDropdown"
                                    onClick={toggleDropdown}
                                >
                                    All Residential
                                </button>
                            </div>
                            <SearchComponent activeTab={activeTab} searchInput={searchInput} setSearchInput={setSearchInput} />
                            <button className="search-btn">Search</button>
                        </div>
                    )}

                    {(activeTab === "new-launch") && (
                        <div className="search-box">
                            <div >
                                <button
                                    className="custom-select"
                                >
                                    Residential
                                </button>
                            </div>
                            <SearchComponent searchInput={searchInput} setSearchInput={setSearchInput} />
                            <button className="search-btn">Search</button>
                        </div>
                    )}

                    {(activeTab === "commercial") && (
                        <div className="search-box">
                            <div ref={dropdownRef}>
                                <button
                                    className="dropdown-toggle custom-select propertyDropdown"
                                    onClick={toggleDropdown}
                                >
                                    Buy
                                </button>
                            </div>
                            <div ref={dropdownRef}>
                                <button
                                    className="dropdown-toggle custom-select propertyDropdown"
                                    onClick={toggleDropdown}
                                >
                                    All Residential
                                </button>
                            </div>
                            <SearchComponent searchInput={searchInput} setSearchInput={setSearchInput} />
                            <button className="search-btn">Search</button>
                        </div>
                    )}



                    {/* Dropdown + Filter Area */}
                    <div
                        ref={menuRef}
                        className={`main_checkbox_input_filter propertyDropdownMenu ${isDropdownOpen ? "active" : ""}`}
                    >
                        <DropdownMenuComponent
                            selectedFilters={selectedFilters}
                            setSelectedFilters={setSelectedFilters}
                            filterOptions={filterOptions}
                        />

                        {(activeTab === "rent" || activeTab === "buy" || activeTab === "pg") && (
                            <ExtraFiltersComponent
                                activeFilter={activeFilter}
                                handleFilterClick={handleFilterClick}
                                filterValues={filterValues}
                                setFilterValues={setFilterValues}
                            />
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SearchBar;
