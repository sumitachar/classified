import React, { useState, useRef, useEffect, useContext, useMemo, useCallback } from 'react';
import { UserContext } from '../../context/userContext';
import { useNavigate } from 'react-router-dom';
import ExtraFiltersComponent from './ExtraFiltersComponent';
import SearchComponent from './SearchComponent';
import DropdownMenuComponent from './DropdownMenuComponent';
import { FILTER_OPTIONS, DEFAULT_LABELS } from '../../utils/filterConstants';

const OtherSearchBar = () => {
  const { activeTab, setActiveTab, filterValues, setFilterValues } = useContext(UserContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const dropdownRef = useRef(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const currentFilterOptions = useMemo(() => {
    return FILTER_OPTIONS[activeTab === "projects" ? "projects" : "default"];
  }, [activeTab]);

  const defaultLabel = useMemo(() => {
    return DEFAULT_LABELS[activeTab === "projects" ? "projects" : "default"];
  }, [activeTab]);

  const selectedFilters = useMemo(() => 
    filterValues.propertyTypes.length > 0 ? filterValues.propertyTypes : currentFilterOptions,
    [filterValues.propertyTypes, currentFilterOptions]
  );

  const toggleDropdown = useCallback(() => {
    setIsDropdownOpen(prev => !prev);
  }, []);

  const handleFilterChange = useCallback((newFilters) => {
    setFilterValues(prev => ({
      ...prev,
      propertyTypes: newFilters
    }));
  }, [setFilterValues]);

  const clearFilters = useCallback(() => {
    setFilterValues(prev => ({
      ...prev,
      propertyTypes: []
    }));
  }, [setFilterValues]);

  const dropdownButtonText = useMemo(() => {
    if (selectedFilters.length === 0) {
      return defaultLabel;
    }
    if (selectedFilters.length === currentFilterOptions.length) {
      return defaultLabel;
    }
    const truncatedText = selectedFilters[0].length > 15
      ? `${selectedFilters[0].substring(0, 15)}...`
      : selectedFilters[0];
    return selectedFilters.length > 1
      ? `${truncatedText} +${selectedFilters.length - 1}`
      : truncatedText;
  }, [selectedFilters, currentFilterOptions, defaultLabel]);

  const handleSearch = useCallback(() => {
    const params = new URLSearchParams();
    params.set('tab', activeTab);

    if (selectedFilters.length < currentFilterOptions.length) {
      params.set('propertyTypes', selectedFilters.join(','));
    }

    Object.entries(filterValues).forEach(([key, value]) => {
      if (key === 'priceRange' || key === 'areaRange') {
        if (JSON.stringify(value) !== JSON.stringify([0, key === 'priceRange' ? 290 : 4000])) {
          params.set(key, JSON.stringify(value));
        }
      }
      else if (Array.isArray(value) && value.length > 0 && key !== 'propertyTypes') {
        params.set(key, value.join(','));
      }
      else if (typeof value === 'string' && value) {
        params.set(key, value);
      }
    });

    navigate(`/search?${params.toString()}`);
  }, [activeTab, selectedFilters, currentFilterOptions, filterValues, navigate]);

  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) &&
        menuRef.current && !menuRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside, true);
    return () => document.removeEventListener('click', handleClickOutside, true);
  }, []);

  return (
    <div className="d-md-block d-none">
      <div className="search-box">
        <div ref={dropdownRef} className="position-relative">
          <button
            className="dropdown-toggle custom-select propertyDropdown"
            onClick={toggleDropdown}
            title={selectedFilters.join(', ')}
            style={{ 
              maxWidth: '180px', 
              textOverflow: 'ellipsis', 
              whiteSpace: 'nowrap', 
              overflow: 'hidden' 
            }}
          >
            {dropdownButtonText}
          </button>
        </div>

        <SearchComponent
          searchInput={searchInput}
          setSearchInput={setSearchInput}
        />

        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div
        ref={menuRef}
        className={`main_checkbox_input_filter propertyDropdownMenu ${isDropdownOpen ? 'active' : ''}`}
        style={{ padding: '20px' }}
      >
        <DropdownMenuComponent
          selectedFilters={filterValues.propertyTypes}
          onFilterChange={handleFilterChange}
          filterOptions={currentFilterOptions}
        />

        {(activeTab === "buy" || activeTab === "rent" || activeTab === "pg") && (
          <div style={{ marginTop: '15px', fontSize: '13px', marginBottom: "2rem" }}>
            Looking for commercial properties?{' '}
            <a
              href="#"
              style={{ color: '#007bff', textDecoration: 'none' }}
              onClick={() => setActiveTab('commercial')}
            >
              Click here
            </a>
          </div>
        )}

        <ExtraFiltersComponent selectedfilteredOption={activeTab} />
      </div>
    </div>
  );
};

export default React.memo(OtherSearchBar);