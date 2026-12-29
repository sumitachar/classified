import React, { useContext, useRef, useEffect, useMemo, useCallback, useState } from 'react';
import SearchComponent from './SearchComponent';
import { UserContext } from '../../context/userContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ExtraFiltersComponent from './ExtraFiltersComponent';

const COMMERCIAL_PROPERTY_TYPES = {
    buy: {
        label: 'Buy',
        options: [
            'Flat/Apartment',
            'Independent/Builder Floor',
            'Independent House/Villa',
            'Residential Land',
            '1 RK / Studio Apartment',
            'Farm House',
            'Serviced Apartments',
            'Other',
        ],
        investmentOptions: [
            'Pre Leased Spaces',
            'Food Courts',
            'Restaurants',
            'Multiplexes',
            'SCO Plots',
        ],
    },
    lease: {
        label: 'Lease',
        options: [
            'Office Spaces',
            'Shops & Retail',
            'Other commercial spaces',
            'Factory & Manufacturing',
        ],
        subOptions: {
            'Office Spaces': ['Ready to move offices', 'Furnished offices', 'Bare shell offices'],
            'Shops & Retail': ['Shops', 'Showrooms'],
            'Other commercial spaces': [
                'Commercial/Inst. Land',
                'Agricultural/Farm Land',
                'Industrial Land/Plots',
                'Warehouse',
                'Cold Storage',
                'Hotel/Resorts',
                'Others'
            ],
            'Factory & Manufacturing': ['Factory', 'Manufacturing']
        },
        optionTypes: {
            'Office Spaces': 'radio',
            'Shops & Retail': 'checkbox',
            'Other commercial spaces': 'checkbox',
            'Factory & Manufacturing': 'checkbox'
        }
    },
    invest: {
        label: 'Invest',
        options: [],
        investmentOptions: [],
    }
};

const CommercialSearchBar = () => {
    const { activeTab, setActiveTab, filterValues, setFilterValues } = useContext(UserContext);
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    
    const dropdownRef = useRef(null);
    const secondDropdownRef = useRef(null);
    const menuRef = useRef(null);
    const secondMenuRef = useRef(null);
    
    const [searchInput, setSearchInput] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [secondDropdown, setSecondDropdown] = useState(false);
    
    // Initialize all options as checked by default
    const initializeDefaultValues = useCallback(() => {
        if (!filterValues.commercialOption) {
            setFilterValues(prev => ({
                ...prev,
                commercialOption: 'buy',
                commercialValues: [...COMMERCIAL_PROPERTY_TYPES.buy.options, ...COMMERCIAL_PROPERTY_TYPES.buy.investmentOptions],
                leaseOption: 'Office Spaces',
                officeType: COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Office Spaces'][0],
                shopsValues: [...COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Shops & Retail']],
                otherValues: [...COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Other commercial spaces']],
                factoryValues: [...COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Factory & Manufacturing']]
            }));
        }
    }, [filterValues.commercialOption, setFilterValues]);

    useEffect(() => {
        initializeDefaultValues();
    }, [initializeDefaultValues]);

    // Get values from context with proper array fallbacks
    // console.log("filterValues",filterValues.commercialValues)
    const selectedOption = filterValues.commercialOption || 'buy';
    const selectedValues = Array.isArray(filterValues.commercialValues) ? 
        filterValues.commercialValues : 
        (filterValues.commercialValues ? [filterValues.commercialValues]:
        [...COMMERCIAL_PROPERTY_TYPES.buy.options, ...COMMERCIAL_PROPERTY_TYPES.buy.investmentOptions] )

        // console.log("selectedValues",selectedValues)
    
    const selectedLeaseOption = filterValues.leaseOption || 'Office Spaces';
    
    const selectedLeaseSubValues = {
        'Office Spaces': filterValues.officeType || COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Office Spaces'][0],
        'Shops & Retail': Array.isArray(filterValues.shopsValues) ? 
            filterValues.shopsValues : 
            (filterValues.shopsValues ? [filterValues.shopsValues] : [...COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Shops & Retail']]),
        'Other commercial spaces': Array.isArray(filterValues.otherValues) ? 
            filterValues.otherValues : 
            (filterValues.otherValues ? [filterValues.otherValues] : [...COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Other commercial spaces']]),
        'Factory & Manufacturing': Array.isArray(filterValues.factoryValues) ? 
            filterValues.factoryValues : 
            (filterValues.factoryValues ? [filterValues.factoryValues] : [...COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Factory & Manufacturing']])
    };

    const memoizedCurrentProperty = useMemo(() => COMMERCIAL_PROPERTY_TYPES[selectedOption], [selectedOption]);

    const toggleDropdown = useCallback(() => {
        setIsDropdownOpen(prev => !prev);
        setSecondDropdown(false);
    }, []);

    const toggleSecondDropdown = useCallback(() => {
        setSecondDropdown(prev => !prev);
        setIsDropdownOpen(false);
    }, []);

    const handleInputChange = useCallback((value) => {
        setFilterValues(prev => {
            const currentValues = Array.isArray(prev.commercialValues) ? 
                prev.commercialValues : 
                (prev.commercialValues ? [prev.commercialValues] : []);
            
            const newValues = currentValues.includes(value)
                ? currentValues.filter(item => item !== value)
                : [...currentValues, value];
            
            return {
                ...prev,
                commercialValues: newValues
            };
        });
    }, [setFilterValues]);

    const handleOptionChange = useCallback((value) => {
        const initialValues = {
            buy: [...COMMERCIAL_PROPERTY_TYPES.buy.options, ...COMMERCIAL_PROPERTY_TYPES.buy.investmentOptions],
            lease: [],
            invest: []
        };

        const initialLeaseValues = {
            leaseOption: 'Office Spaces',
            officeType: COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Office Spaces'][0],
            shopsValues: [...COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Shops & Retail']],
            otherValues: [...COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Other commercial spaces']],
            factoryValues: [...COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Factory & Manufacturing']]
        };

        setFilterValues(prev => ({
            ...prev,
            commercialOption: value,
            commercialValues: initialValues[value],
            ...(value === 'lease' ? initialLeaseValues : {
                leaseOption: '',
                officeType: '',
                shopsValues: [],
                otherValues: [],
                factoryValues: []
            })
        }));
        setIsDropdownOpen(false);
        setSecondDropdown(value !== 'invest');
    }, [setFilterValues]);

    const handleLeaseOptionChange = useCallback((option) => {
        const subOptions = COMMERCIAL_PROPERTY_TYPES.lease.subOptions[option] || [];
        const isRadio = COMMERCIAL_PROPERTY_TYPES.lease.optionTypes[option] === 'radio';

        const initialValues = isRadio 
            ? subOptions[0] || ''
            : [...subOptions];

        setFilterValues(prev => ({
            ...prev,
            leaseOption: option,
            officeType: option === 'Office Spaces' ? initialValues : '',
            shopsValues: option === 'Shops & Retail' ? initialValues : [],
            otherValues: option === 'Other commercial spaces' ? initialValues : [],
            factoryValues: option === 'Factory & Manufacturing' ? initialValues : []
        }));
    }, [setFilterValues]);

    const handleLeaseSubOptionChange = useCallback((value) => {
        const isRadio = COMMERCIAL_PROPERTY_TYPES.lease.optionTypes[selectedLeaseOption] === 'radio';
        
        setFilterValues(prev => {
            const fieldName = selectedLeaseOption === 'Office Spaces' ? 'officeType' : 
                selectedLeaseOption === 'Shops & Retail' ? 'shopsValues' :
                selectedLeaseOption === 'Other commercial spaces' ? 'otherValues' : 'factoryValues';
            
            const currentValue = prev[fieldName];
            
            let newValue;
            if (isRadio) {
                newValue = value;
            } else {
                const currentArray = Array.isArray(currentValue) ? 
                    currentValue : 
                    (currentValue ? [currentValue] : []);
                
                newValue = currentArray.includes(value)
                    ? currentArray.filter(item => item !== value)
                    : [...currentArray, value];
            }
            
            return {
                ...prev,
                [fieldName]: newValue
            };
        });
    }, [selectedLeaseOption, setFilterValues]);

    const truncateText = useCallback((text, maxLength) => {
        return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
    }, []);

    const getSecondButtonLabel = useCallback(() => {
        if (selectedOption === 'buy') {
            if (selectedValues.length === 0) return 'Property Types';
            if (selectedValues.length === (COMMERCIAL_PROPERTY_TYPES.buy.options.length + COMMERCIAL_PROPERTY_TYPES.buy.investmentOptions.length)) return 'All Commercial';
            if (selectedValues.length === 1) return truncateText(selectedValues[0], 20);
            return `${truncateText(selectedValues[0], 12)} +${selectedValues.length - 1} more`;
        } else if (selectedOption === 'lease') {
            const currentSubValues = selectedLeaseSubValues[selectedLeaseOption];
            if (COMMERCIAL_PROPERTY_TYPES.lease.optionTypes[selectedLeaseOption] === 'radio') {
                return currentSubValues ? truncateText(currentSubValues, 20) : 'Property Types';
            } else {
                const valuesArray = Array.isArray(currentSubValues) ? currentSubValues : [];
                if (valuesArray.length === 0) return 'Property Types';
                if (valuesArray.length === COMMERCIAL_PROPERTY_TYPES.lease.subOptions[selectedLeaseOption]?.length) 
                    return `All ${selectedLeaseOption}`;
                if (valuesArray.length === 1) return truncateText(valuesArray[0], 20);
                return `${truncateText(valuesArray[0], 12)} +${valuesArray.length - 1} more`;
            }
        }
        return 'Investment Options';
    }, [selectedOption, selectedValues, selectedLeaseSubValues, selectedLeaseOption, truncateText]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current && !dropdownRef.current.contains(event.target) &&
                secondDropdownRef.current && !secondDropdownRef.current.contains(event.target) &&
                menuRef.current && !menuRef.current.contains(event.target) &&
                secondMenuRef.current && !secondMenuRef.current.contains(event.target)
            ) {
                setIsDropdownOpen(false);
                setSecondDropdown(false);
            }
        };

        document.addEventListener('click', handleClickOutside, true);
        return () => document.removeEventListener('click', handleClickOutside, true);
    }, []);

    const renderBuyOptions = useCallback(() => (
        <div className="d-flex" style={{ gap: '30px' }}>
            <div style={{ flex: 2 }}>
                <div style={{ fontWeight: 'bold', marginBottom: '15px', fontSize: '16px' }}>
                    Property Types
                </div>
                <div className="property-options" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {memoizedCurrentProperty.options.map((label) => (
                        <label key={label} style={{ display: 'flex', alignItems: 'center', fontSize: '14px' }}>
                            <input
                                type="checkbox"
                                value={label}
                                style={{ marginRight: '8px' }}
                                checked={selectedValues.includes(label)}
                                onChange={() => handleInputChange(label)}
                            />
                            {label}
                        </label>
                    ))}
                </div>
                <div style={{ marginTop: '15px', fontSize: '13px' }}>
                    Looking for residential properties?{' '}
                    <a
                        href="#"
                        style={{ color: '#007bff', textDecoration: 'none' }}
                        onClick={() => setActiveTab('buy')}
                    >
                        Click here
                    </a>
                </div>
            </div>

            <div style={{ width: '1px', backgroundColor: '#ddd' }}></div>

            <div style={{ flex: 1 }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '15px',
                }}>
                    <div style={{ fontWeight: 'bold', fontSize: '16px' }}>
                        Investment Options{' '}
                        <span style={{
                            backgroundColor: '#ffe6e6',
                            color: '#ff0000',
                            fontSize: '10px',
                            padding: '2px 6px',
                            borderRadius: '5px',
                            marginLeft: '5px',
                        }}>
                            NEW
                        </span>
                    </div>
                    <span
                        style={{ color: '#007bff', fontSize: '16px', cursor: 'pointer' }}
                        onClick={() => setFilterValues(prev => ({ 
                            ...prev, 
                            commercialValues: [...COMMERCIAL_PROPERTY_TYPES.buy.options] 
                        }))}
                    >
                        Clear
                    </span>
                </div>
                <div className="investment-options" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {memoizedCurrentProperty.investmentOptions.map((investmentLabel) => (
                        <label key={investmentLabel} style={{ display: 'flex', alignItems: 'center', fontSize: '14px' }}>
                            <input
                                type="checkbox"
                                value={investmentLabel}
                                style={{ marginRight: '8px' }}
                                checked={selectedValues.includes(investmentLabel)}
                                onChange={() => handleInputChange(investmentLabel)}
                            />
                            {investmentLabel}
                        </label>
                    ))}
                </div>
            </div>
        </div>
    ), [memoizedCurrentProperty, selectedValues, handleInputChange, setActiveTab, setFilterValues]);

    const renderLeaseOptions = useCallback(() => {
        const isRadio = COMMERCIAL_PROPERTY_TYPES.lease.optionTypes[selectedLeaseOption] === 'radio';
        const currentSubValues = selectedLeaseSubValues[selectedLeaseOption];
        const subOptions = COMMERCIAL_PROPERTY_TYPES.lease.subOptions[selectedLeaseOption] || [];

        return (
            <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '15px', fontSize: '16px' }}>
                        Property Types
                    </div>
                    <span
                        style={{ color: '#007bff', fontSize: '16px', cursor: 'pointer' }}
                        onClick={() => {
                            const initialValues = isRadio 
                                ? subOptions[0] || ''
                                : [...subOptions];
                            setFilterValues(prev => ({
                                ...prev,
                                [selectedLeaseOption === 'Office Spaces' ? 'officeType' : 
                                 selectedLeaseOption === 'Shops & Retail' ? 'shopsValues' :
                                 selectedLeaseOption === 'Other commercial spaces' ? 'otherValues' : 'factoryValues']: initialValues
                            }));
                        }}
                    >
                        Clear
                    </span>
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {memoizedCurrentProperty.options.map((label) => (
                        <label key={label} style={{ display: 'flex', alignItems: 'center', fontSize: '14px' }}>
                            <input
                                type="radio"
                                name="leaseOptions"
                                value={label}
                                checked={selectedLeaseOption === label}
                                onChange={(e) => handleLeaseOptionChange(e.target.value)}
                                style={{ marginRight: '8px' }}
                            />
                            {label}
                        </label>
                    ))}
                </div>

                {selectedLeaseOption && subOptions.length > 0 && (
                    <div style={{ marginTop: '20px' }}>
                        <div style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '10px' }}>
                            {selectedLeaseOption === 'Office Spaces'
                                ? 'Select Office Space Type'
                                : selectedLeaseOption}
                        </div>
                        <div className="property-options" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                            {subOptions.map((option) => (
                                <label key={option} style={{ display: 'flex', alignItems: 'center', fontSize: '14px' }}>
                                    <input
                                        type={isRadio ? 'radio' : 'checkbox'}
                                        name={isRadio ? 'subOptions' : `subOptions-${selectedLeaseOption}`}
                                        value={option}
                                        checked={isRadio
                                            ? currentSubValues === option
                                            : Array.isArray(currentSubValues) 
                                                ? currentSubValues.includes(option)
                                                : currentSubValues === option}
                                        onChange={() => handleLeaseSubOptionChange(option)}
                                        style={{ marginRight: '8px' }}
                                    />
                                    {option}
                                </label>
                            ))}
                        </div>
                    </div>
                )}
                <div style={{ marginTop: '15px', fontSize: '13px' }}>
                    Looking for residential properties?{' '}
                    <a
                        href="#"
                        style={{ color: '#007bff', textDecoration: 'none' }}
                        onClick={() => setActiveTab('buy')}
                    >
                        Click here
                    </a>
                </div>
            </>
        );
    }, [memoizedCurrentProperty, selectedLeaseOption, selectedLeaseSubValues, handleLeaseOptionChange, handleLeaseSubOptionChange, setActiveTab, setFilterValues]);

    const renderInvestOptions = useCallback(() => (
        <div>
            <div style={{ fontWeight: 'bold', marginBottom: '15px', fontSize: '16px' }}>
                Investment Options
            </div>
            <div style={{ color: '#666', marginBottom: '20px' }}>
                Explore our premium investment opportunities. More options coming soon!
            </div>
            <div style={{ marginTop: '15px', fontSize: '13px' }}>
                Looking for residential properties?{' '}
                <a
                    href="#"
                    style={{ color: '#007bff', textDecoration: 'none' }}
                    onClick={() => setActiveTab('buy')}
                >
                    Click here
                </a>
            </div>
        </div>
    ), [setActiveTab]);

    const handleSearch = useCallback(() => {
        const params = new URLSearchParams();
        
        params.set('tab', activeTab);
        params.set('commercialOption', selectedOption);
        
        // Ensure selectedValues is always treated as an array
        const safeSelectedValues = Array.isArray(selectedValues) ? selectedValues : [];
        if (safeSelectedValues.length > 0) {
            params.set('commercialValues', safeSelectedValues.join(','));
        }
        
        if (selectedOption === 'lease') {
            params.set('leaseOption', selectedLeaseOption);
            
            // Handle different lease sub-options
            if (selectedLeaseOption === 'Office Spaces' && selectedLeaseSubValues['Office Spaces']) {
                params.set('officeType', selectedLeaseSubValues['Office Spaces']);
            }
            
            if (selectedLeaseOption === 'Shops & Retail') {
                const shopsValues = Array.isArray(selectedLeaseSubValues['Shops & Retail']) ? 
                    selectedLeaseSubValues['Shops & Retail'] : [];
                if (shopsValues.length > 0) {
                    params.set('shopsValues', shopsValues.join(','));
                }
            }
            
            if (selectedLeaseOption === 'Other commercial spaces') {
                const otherValues = Array.isArray(selectedLeaseSubValues['Other commercial spaces']) ? 
                    selectedLeaseSubValues['Other commercial spaces'] : [];
                if (otherValues.length > 0) {
                    params.set('otherValues', otherValues.join(','));
                }
            }
            
            if (selectedLeaseOption === 'Factory & Manufacturing') {
                const factoryValues = Array.isArray(selectedLeaseSubValues['Factory & Manufacturing']) ? 
                    selectedLeaseSubValues['Factory & Manufacturing'] : [];
                if (factoryValues.length > 0) {
                    params.set('factoryValues', factoryValues.join(','));
                }
            }
        }
        
        // Add other filter values
        Object.entries(filterValues).forEach(([key, value]) => {
            if (key === 'priceRange' || key === 'areaRange') {
                params.set(key, JSON.stringify(value));
            } else if (Array.isArray(value) && value.length > 0 && 
                      !['commercialValues', 'shopsValues', 'otherValues', 'factoryValues'].includes(key)) {
                params.set(key, value.join(','));
            } else if (typeof value === 'string' && value) {
                params.set(key, value);
            }
        });
        
        navigate(`/search?${params.toString()}`);
    }, [activeTab, selectedOption, selectedValues, selectedLeaseOption, selectedLeaseSubValues, filterValues, navigate]);

    return (
        <div className="d-md-block d-none">
            <div className="search-box">
                <div ref={dropdownRef} className="position-relative">
                    <button className="dropdown-toggle custom-select propertyDropdown" onClick={toggleDropdown}>
                        {memoizedCurrentProperty.label}
                    </button>
                </div>

                <div ref={secondDropdownRef} className="position-relative">
                    <button
                        className="dropdown-toggle custom-select propertyDropdown"
                        title={selectedOption === 'buy' 
                            ? (Array.isArray(selectedValues) ? selectedValues.join(', ') : '')
                            : (Array.isArray(selectedLeaseSubValues[selectedLeaseOption]) ? 
                                selectedLeaseSubValues[selectedLeaseOption].join(', ') : 
                                (selectedLeaseSubValues[selectedLeaseOption] || 'Select options'))}
                        style={{ maxWidth: '180px', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}
                        onClick={toggleSecondDropdown}
                    >
                        {getSecondButtonLabel()}
                    </button>
                </div>

                <SearchComponent searchInput={searchInput} setSearchInput={setSearchInput} />
                <button className="search-btn" onClick={handleSearch}>Search</button>
            </div>

            {!secondDropdown&&<div
                ref={menuRef}
                className={`main_radio_input_filter propertyDropdownMenu ${isDropdownOpen ? 'active' : ''}`}
            >
                <div className="dropdown-content">
                    <div className="d-flex justify-content-between px-4 py-3">
                        {Object.entries(COMMERCIAL_PROPERTY_TYPES).map(([key, { label }]) => (
                            <div className="d-flex align-items-center" key={key} style={{ flex: 1 }}>
                                <input
                                    type="radio"
                                    name="option"
                                    id={key}
                                    value={key}
                                    className="form-check-input me-2"
                                    style={{ transform: 'scale(1.1)' }}
                                    checked={selectedOption === key}
                                    onChange={(e) => handleOptionChange(e.target.value)}
                                />
                                <label htmlFor={key} className="fw-bold text-capitalize ms-2">
                                    {label}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="border-top mx-3 my-2"></div>
                <div className="d-flex align-items-center gap-2  px-4 py-2">
                    <span className="d-flex align-items-center">
                        <span className="new-badge">NEW</span>
                        <span className="ms-2">Looking to invest?</span>
                    </span>
                    <a href="#" className="text-primary text-decoration-none" onClick={() => handleOptionChange('invest')}>
                        Click here
                    </a>
                </div>
            </div>}

            {secondDropdown  && (
                <div
                    ref={secondMenuRef}
                    className={`main_checkbox_input_filter propertyDropdownMenu ${secondDropdown || selectedOption === 'invest' ? 'active' : ''}`}
                    style={{ padding: '20px' }}
                >
                    {selectedOption === 'buy' 
                        ? renderBuyOptions() 
                        : selectedOption === 'lease' 
                            ? renderLeaseOptions() 
                            : renderInvestOptions()
                    }
                    <div className="border-top mx-3 my-2"></div>
                    <div className="d-flex align-items-center gap-2 px-1 py-2 mb-4">
                        <span className="d-flex align-items-center">
                            <span className="new-badge">NEW</span>
                            <span className="ms-2">Looking to invest?</span>
                        </span>
                        <a href="#" className="text-primary text-decoration-none" onClick={() => handleOptionChange('invest')}>
                            Click here
                        </a>
                    </div>
                    <ExtraFiltersComponent selectedfilteredOption={selectedOption}/>
                </div>
            )}
        </div>
    );
};

export default CommercialSearchBar;