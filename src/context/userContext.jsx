import { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DEFAULT_RANGES, FILTER_OPTIONS } from '../utils/filterConstants';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [searchParams] = useSearchParams();
  const [homePageData, setHomePageData] = useState([]);
  const [isSearchPage, setIsSearchPage] = useState(false);

  const parseRange = (str, defaultValue) => {
    if (!str) return defaultValue;
    try {
      if (str.startsWith('[') && str.endsWith(']')) {
        const parsed = JSON.parse(str);
        return Array.isArray(parsed) ? parsed : defaultValue;
      }
      const values = str.split(',').map(Number).filter(n => !isNaN(n));
      return values.length === 2 ? values : defaultValue;
    } catch (error) {
      console.error(`Failed to parse "${str}":`, error);
      return defaultValue;
    }
  };

  const safeSplit = (str) => {
    return str ? str.split(',').filter(Boolean) : [];
  };

  const getInitialState = useCallback(() => {
    const tab = searchParams.get('tab') || 'buy';
    const propertyTypes = searchParams.get('propertyTypes');
    
    return {
      activeTab: tab,
      activeFilter: null,
      filterValues: {
        priceRange: parseRange(searchParams.get('priceRange'), DEFAULT_RANGES.price),
        areaRange: parseRange(searchParams.get('areaRange'), DEFAULT_RANGES.area),
        bedrooms: safeSplit(searchParams.get('bedrooms')),
        furnishing: safeSplit(searchParams.get('furnishing')),
        construction: safeSplit(searchParams.get('construction')),
        postedBy: safeSplit(searchParams.get('postedBy')),
        sharing: safeSplit(searchParams.get('sharing')),
        availablefor: safeSplit(searchParams.get('availablefor')),
        situatedin: safeSplit(searchParams.get('situatedin')),
        businessType: safeSplit(searchParams.get('businessType')),
        propertyTypes: propertyTypes 
          ? safeSplit(propertyTypes) 
          : [...FILTER_OPTIONS[tab === 'projects' ? 'projects' : 'default']],
        commercialOption: searchParams.get('commercialOption') || 'buy',
        commercialValues: safeSplit(searchParams.get('commercialValues')),
        leaseOption: searchParams.get('leaseOption') || 'Office Spaces',
        officeType: searchParams.get('officeType') || '',
        shopsValues: safeSplit(searchParams.get('shopsValues')),
        otherValues: safeSplit(searchParams.get('otherValues')),
        factoryValues: safeSplit(searchParams.get('factoryValues'))
      }
    };
  }, [searchParams]);

  const [state, setState] = useState(getInitialState);

  useEffect(() => {
    if (isSearchPage) {
      setState(getInitialState());
    }
  }, [getInitialState, isSearchPage]);

  useEffect(() => {
    if (!isSearchPage) return;

    const params = new URLSearchParams();
    params.set('tab', state.activeTab);

    Object.entries(state.filterValues).forEach(([key, value]) => {
      if (Array.isArray(value) && value.length > 0) {
        if (key === 'priceRange' || key === 'areaRange') {
          params.set(key, JSON.stringify(value));
        } else {
          params.set(key, value.join(','));
        }
      } else if (value && typeof value === 'string' && value.trim() !== '') {
        params.set(key, value);
      }
    });

    const newSearch = params.toString();
    const currentSearch = window.location.search.slice(1);
    
    if (currentSearch !== newSearch) {
      window.history.replaceState(null, '', `?${newSearch}`);
    }
  }, [state.activeTab, state.filterValues, isSearchPage]);

  const setActiveTab = useCallback((tab) => {
    setState(prev => ({
      ...prev,
      activeTab: tab,
      activeFilter: null,
      filterValues: {
        ...prev.filterValues,
        commercialOption: 'buy',
        commercialValues: [],
        leaseOption: 'Office Spaces',
        officeType: '',
        shopsValues: [],
        otherValues: [],
        factoryValues: [],
        propertyTypes: [...FILTER_OPTIONS[tab === 'projects' ? 'projects' : 'default']]
      }
    }));
  }, []);

  const setFilterValues = useCallback((updater) => {
    setState(prev => {
      const newFilterValues = typeof updater === 'function' 
        ? updater(prev.filterValues)
        : updater;
      
      const arrayFields = [
        'bedrooms', 'furnishing', 'construction', 'postedBy', 
        'sharing', 'availablefor', 'situatedin', 'businessType',
        'propertyTypes', 'commercialValues', 'shopsValues',
        'otherValues', 'factoryValues'
      ];
      
      const sanitizedValues = {...newFilterValues};
      arrayFields.forEach(field => {
        sanitizedValues[field] = Array.isArray(sanitizedValues[field]) 
          ? sanitizedValues[field] 
          : (sanitizedValues[field] ? [sanitizedValues[field]] : []);
      });
      
      return {
        ...prev,
        filterValues: sanitizedValues
      };
    });
  }, []);

  const setActiveFilter = useCallback((filter) => {
    setState(prev => ({
      ...prev,
      activeFilter: filter
    }));
  }, []);

  const contextValue = useMemo(() => ({
    ...state,
    homePageData,
    setHomePageData,
    setActiveTab,
    setFilterValues,
    setActiveFilter,
    isSearchPage,
    setIsSearchPage
  }), [state, homePageData, setActiveTab, setFilterValues, setActiveFilter, isSearchPage]);

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};