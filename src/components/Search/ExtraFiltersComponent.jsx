import React, { useContext, useMemo, useCallback } from 'react';
import PriceRangeSlider from '../extra/PriceRangeSlider';
import AreaRangeSlider from '../extra/AreaRangeSlider';
import { UserContext } from '../../context/userContext';

const FILTER_OPTIONS_CONFIG = {
  buy: [
    { key: "budget", label: "Budget" },
    { key: "bedroom", label: "Bedrooms" },
    { key: "construction", label: "Construction Status" },
    { key: "postedBy", label: "Posted By" }
  ],
  rent: [
    { key: "budget", label: "Budget" },
    { key: "bedroom", label: "Bedrooms" },
    { key: "postedBy", label: "Posted By" },
    { key: "furnishing", label: "Furnishing" }
  ],
  pg: [
    { key: "budget", label: "Budget" },
    { key: "sharing", label: "Sharing" },
    { key: "postedBy", label: "Posted By" },
    { key: "availablefor", label: "Available For" }
  ],
  projects: [
    { key: "budget", label: "Budget" },
    { key: "bedroom", label: "Bedrooms" }
  ],
  invest: [
    { key: "budget", label: "Budget" }
  ],
  'Office Spaces': [
    { key: "budget", label: "Budget" },
    { key: "area", label: "Area" },
    { key: "postedBy", label: "Posted By" }
  ],
  'Shops & Retail': [
    { key: "budget", label: "Budget" },
    { key: "area", label: "Area" },
    { key: "situatedin", label: "Situated In" },
    { key: "businessType", label: "Business Type" }
  ],
  'Other commercial spaces': [
    { key: "budget", label: "Budget" },
    { key: "area", label: "Area" },
    { key: "postedBy", label: "Posted By" }
  ],
  'Factory & Manufacturing': [
    { key: "budget", label: "Budget" },
    { key: "area", label: "Area" },
    { key: "postedBy", label: "Posted By" },
    { key: "situatedin", label: "Situated In" },
    { key: "businessType", label: "Business Type" }
  ]
};

const BUTTON_OPTIONS = {
  bedrooms: ["1 RK/1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"],
  construction: ["New Launch", "Under Construction", "Ready to Move"],
  postedBy: ["Owner", "Builder", "Dealer"],
  furnishing: ["Furnished", "Semi-furnished", "Unfurnished"],
  sharing: ["Private Rooms", "2 Per Room", "2+ Per Room"],
  availablefor: ["Girls", "Boys"],
  situatedin: ["Malls", "Commercial Projects", "Residential Project", "Retail Complex/Building", "Market/High Street"],
  businessType: [
    "Jewellery", "Gym", "Grocery", "Meat", "Clinic", "Stationery", "Mobile", "Clothes",
    "Footwear", "Medical", "Salon/Spa", "Fast Food", "Coffee", "ATM", "Juice", "Sweet",
    "Bakery", "Boutique", "Pub/Bar", "Restaurants", "Tea Stall", "Dental Clinic",
    "Cloud Kitchen", "Other business type"
  ]
};

const ExtraFiltersComponent = ({ selectedfilteredOption }) => {
  const { activeFilter, setActiveFilter, filterValues, setFilterValues } = useContext(UserContext);

  // Debug current filter values

  // Fixed toggle function with proper state updates
  const toggleArrayValue = useCallback((key, value) => {
    console.log(`Toggling ${value} in ${key}`);
    setFilterValues(prev => {
      const currentValues = Array.isArray(prev[key]) ? prev[key] : [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(item => item !== value)
        : [...currentValues, value];
      
      const updatedState = {
        ...prev,
        [key]: newValues
      };
      
      console.log('Updated filter values:', updatedState);
      return updatedState;
    });
  }, [setFilterValues]);

  // Button renderer with proper state access
  const renderOptionButtons = useCallback((options, filterKey, label) => {
    const currentValues = Array.isArray(filterValues[filterKey]) ? filterValues[filterKey] : [];
    
    return (
      <div className="filter-section mb-4">
        <h5 className="fw-semibold mb-3">{label}</h5>
        <div className="d-flex flex-wrap gap-2">
          {options.map(item => (
            <button
              key={item}
              type="button"
              className={`btn btn-sm ${currentValues.includes(item) ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => {
                console.log(`Clicked ${item} in ${filterKey}`);
                toggleArrayValue(filterKey, item);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    );
  }, [filterValues, toggleArrayValue]);

  // Filter renderers with proper dependencies
  const filterRenderers = useMemo(() => ({
    budget: () => (
      <div className="inPageSearchBox__leftFil">
        <PriceRangeSlider
          values={filterValues.priceRange || [0, 290]}
          onChange={(values) => {
            console.log('Price range changed:', values);
            setFilterValues(prev => ({
              ...prev,
              priceRange: values
            }));
          }}
        />
      </div>
    ),
    area: () => (
      <div className="inPageSearchBox__leftFil">
        <AreaRangeSlider
          values={filterValues.areaRange || [0, 4000]}
          onChange={(values) => {
            console.log('Area range changed:', values);
            setFilterValues(prev => ({
              ...prev,
              areaRange: values
            }));
          }}
        />
      </div>
    ),
    bedroom: () => renderOptionButtons(BUTTON_OPTIONS.bedrooms, "bedrooms", "Number of Bedrooms"),
    construction: () => renderOptionButtons(BUTTON_OPTIONS.construction, "construction", "Construction Status"),
    postedBy: () => renderOptionButtons(BUTTON_OPTIONS.postedBy, "postedBy", "Posted By"),
    furnishing: () => renderOptionButtons(BUTTON_OPTIONS.furnishing, "furnishing", "Furnishing"),
    sharing: () => renderOptionButtons(BUTTON_OPTIONS.sharing, "sharing", "Sharing"),
    availablefor: () => renderOptionButtons(BUTTON_OPTIONS.availablefor, "availablefor", "Available For"),
    situatedin: () => renderOptionButtons(BUTTON_OPTIONS.situatedin, "situatedin", "Situated In"),
    businessType: () => renderOptionButtons(BUTTON_OPTIONS.businessType, "businessType", "Business Type")
  }), [filterValues, setFilterValues, renderOptionButtons]);

  // Memoized filter tabs based on selected option
  const filterTabs = useMemo(() => 
    FILTER_OPTIONS_CONFIG[selectedfilteredOption] || [],
    [selectedfilteredOption]
  );

  // Memoized active filter renderer
  const renderActiveFilter = useMemo(() => {
    if (!activeFilter) return null;
    const renderer = filterRenderers[activeFilter];
    return renderer ? renderer() : null;
  }, [activeFilter, filterRenderers]);

  return (
    <div className="filter-container">
      <div className="filter-tabs d-flex flex-wrap gap-2 mb-3">
        {filterTabs.map(filter => (
          <button
            key={filter.key}
            className={`btn btn-outline-dark btn-sm ${activeFilter === filter.key ? 'active' : ''}`}
            onClick={() => {
              console.log('Selected filter tab:', filter.key);
              setActiveFilter(filter.key);
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="filter-content">
        {renderActiveFilter}
      </div>
    </div>
  );
};

export default React.memo(ExtraFiltersComponent);