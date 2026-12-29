import { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [searchParams] = useSearchParams();

  // Enhanced parsing utilities
  const parseRange = (str, defaultValue) => {
    if (!str) return defaultValue;
    try {
      const strToParse = str.startsWith('[') ? str : `[${str}]`;
      const parsed = JSON.parse(strToParse);
      return Array.isArray(parsed) && parsed.length === 2 ? parsed : defaultValue;
    } catch (error) {
      console.error('Range parsing error:', error);
      return defaultValue;
    }
  };

  const safeSplit = (str) => {
    return str ? str.split(',').filter(Boolean) : [];
  };

  // Initial state from URL
  const getInitialState = () => {
    const initialState = {
      activeTab: searchParams.get('tab') || 'buy',
      activeFilter: null,
      filterValues: {
        propertyTypes: safeSplit(searchParams.get('propertyTypes')),
        priceRange: parseRange(searchParams.get('priceRange'), [0, 290]),
        areaRange: parseRange(searchParams.get('areaRange'), [0, 4000]),
        bedrooms: safeSplit(searchParams.get('bedrooms')),
        furnishing: safeSplit(searchParams.get('furnishing')),
        construction: safeSplit(searchParams.get('construction')),
        postedBy: safeSplit(searchParams.get('postedBy')),
        sharing: safeSplit(searchParams.get('sharing')),
        availablefor: safeSplit(searchParams.get('availablefor')),
        situatedin: safeSplit(searchParams.get('situatedin')),
        businessType: safeSplit(searchParams.get('businessType'))
      }
    };
    console.log('Initializing state:', initialState);
    return initialState;
  };

  const [state, setState] = useState(getInitialState);

  // State updaters
  const setActiveTab = useCallback((tab) => {
    setState(prev => ({
      activeTab: tab,
      activeFilter: null,
      filterValues: {
        ...getInitialState().filterValues, // Reset to initial filter state
        propertyTypes: [], // Clear property types on tab change
        priceRange: [0, 290],
        areaRange: [0, 4000]
      }
    }));
  }, []);

  const setFilterValues = useCallback((updater) => {
    setState(prev => {
      const newValues = typeof updater === 'function' ? updater(prev.filterValues) : updater;
      console.log('Updating filter values:', newValues);
      return { ...prev, filterValues: newValues };
    });
  }, []);

  const setActiveFilter = useCallback((filter) => {
    setState(prev => ({ ...prev, activeFilter: filter }));
  }, []);

  // Sync state to URL
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('tab', state.activeTab);

    Object.entries(state.filterValues).forEach(([key, value]) => {
      if (!value) return;
      
      if (Array.isArray(value)) {
        if (value.length > 0) {
          params.set(key, key === 'propertyTypes' ? value.join(',') : JSON.stringify(value));
        }
      } else if (typeof value === 'object') {
        try {
          params.set(key, JSON.stringify(value));
        } catch (error) {
          console.error('Stringify error:', error);
        }
      }
    });

    const newUrl = `?${params.toString()}`;
    if (window.location.search !== newUrl) {
      window.history.replaceState(null, '', newUrl);
    }
  }, [state]);

  const contextValue = useMemo(() => ({
    ...state,
    setActiveTab,
    setFilterValues,
    setActiveFilter
  }), [state, setActiveTab, setFilterValues, setActiveFilter]);

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};