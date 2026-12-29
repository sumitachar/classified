import React, { useContext } from "react";
import { UserContext } from "../../context/userContext";

const DropdownMenuComponent = ({ 
  selectedFilters = [], 
  onFilterChange, 
  filterOptions = [] 
}) => {
  const { activeTab } = useContext(UserContext);

  const toggleFilter = (option) => {
    const newFilters = selectedFilters.includes(option)
      ? selectedFilters.filter(item => item !== option)
      : [...selectedFilters, option];
    onFilterChange(newFilters);
  };

  const handleClear = () => {
    onFilterChange([]);
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      marginBottom: "1rem"
    }}>
      {/* Header: Property Types + Clear Button */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "15px",
      }}>
        <div style={{ fontWeight: "bold", fontSize: "16px" }}>
          {activeTab === "projects" ? "Project Types" : "Property Types"}
        </div>
        <button
          onClick={handleClear}
          style={{ 
            background: "none",
            border: "none",
            color: "#0066ff",
            cursor: "pointer",
            fontSize: "16px",
            padding: 0
          }}
          disabled={selectedFilters.length === 0}
        >
          Clear
        </button>
      </div>

      {/* Checkboxes */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "1fr 1fr 1fr", 
        gap: "10px",
        maxHeight: "300px",
        overflowY: "auto",
        paddingRight: "5px"
      }}>
        {filterOptions.map((option) => (
          <label 
            key={option} 
            style={{ 
              display: "flex", 
              alignItems: "center", 
              fontSize: "14px",
              cursor: "pointer"
            }}
          >
            <input
              type="checkbox"
              checked={selectedFilters.includes(option)}
              onChange={() => toggleFilter(option)}
              style={{
                marginRight: "8px",
                cursor: "pointer"
              }}
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
};

export default React.memo(DropdownMenuComponent);