import React, { useContext } from "react";
import { useSearchParams } from "react-router-dom";
import OtherSearchBar from "../../../components/Search/OtherSearchBar";
import CommercialSearchBar from "../../../components/Search/CommercialSearchBar";
import NewLaunchSearchBar from "../../../components/Search/NewLaunchSearchBar";
import { UserContext } from "../../../context/userContext";
import PlotsLands from "../../../components/Search/PlotsLands";

const SearchTabs = () => {
    const [searchParams] = useSearchParams();
    const { activeTab, setActiveTab } = useContext(UserContext);
    
    const tabList = [
        { id: "buy", label: "Buy" },
        { id: "rent", label: "Rent" },
        { id: "new-launch", label: "New Launch" },
        { id: "pg", label: "PG / Co-living" },
        { id: "commercial", label: "Commercial" },
        { id: "plots", label: "Plots/Land" },
        { id: "projects", label: "Projects" },
    ];

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <section className="search-bar mx-auto">
            <div className="search-container">
                {/* ... (mobile filter button) */}
                <div className="d-block ">
                    <ul className="nav nav-tabs" id="searchTabs" role="tablist">
                        {tabList.map((tab) => (
                            <li className="nav-item" key={tab.id}>
                                <button
                                    className={`nav-link ${activeTab === tab.id ? "active" : ""}`}
                                    onClick={() => handleTabClick(tab.id)}
                                    type="button"
                                    role="tab"
                                >
                                    {tab.label}
                                    {tab.id === "new-launch" && <span className="red-dot"></span>}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {["buy", "rent", "pg", "projects"].includes(activeTab) && (
                        <OtherSearchBar />
                    )}

                    {activeTab === "new-launch" && (
                        <NewLaunchSearchBar />
                    )}

                    {activeTab === "commercial" && (
                        <CommercialSearchBar />
                    )}
                    {activeTab === "plots" && (
                        <PlotsLands />
                    )}
                </div>
            </div>
        </section>
    );
};

export default SearchTabs;