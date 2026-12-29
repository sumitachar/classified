import React, { useContext, useEffect, useRef, useState, useMemo, useCallback } from 'react';
import SearchComponent from './SearchComponent';
import { UserContext } from '../../context/userContext';
import { useNavigate } from 'react-router-dom';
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
    const { activeTab, setActiveTab } = useContext(UserContext);
    const [searchInput, setSearchInput] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [secondDropdown, setSecondDropdown] = useState(false);
    const [selectedOption, setSelectedOption] = useState('buy');
    const [selectedfilteredOption, setSelectedfilteredOption] = useState('buy');
    const [selectedValues, setSelectedValues] = useState(COMMERCIAL_PROPERTY_TYPES.buy.options);
    const [selectedLeaseOption, setSelectedLeaseOption] = useState('Office Spaces');
    const navigate = useNavigate();
    const [selectedLeaseSubValues, setSelectedLeaseSubValues] = useState({
        'Office Spaces': 'Ready to move offices',
        'Shops & Retail': COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Shops & Retail'],
        'Other commercial spaces': COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Other commercial spaces'],
        'Factory & Manufacturing': COMMERCIAL_PROPERTY_TYPES.lease.subOptions['Factory & Manufacturing']
    });

    const dropdownRef = useRef(null);
    const secondDropdownRef = useRef(null);
    const menuRef = useRef(null);
    const secondMenuRef = useRef(null);

    const currentProperty = COMMERCIAL_PROPERTY_TYPES[selectedOption];

    // Memoize the current property to prevent unnecessary recalculations
    const memoizedCurrentProperty = useMemo(() => currentProperty, [currentProperty]);

    useEffect(() => {
        setSelectedfilteredOption(selectedOption === 'lease' ? selectedLeaseOption : selectedOption);
    }, [selectedOption, selectedLeaseOption]);

    const toggleDropdown = useCallback(() => {
        setIsDropdownOpen(prev => !prev);
        setSecondDropdown(false);
    }, []);

    const toggleSecondDropdown = useCallback(() => {
        setSecondDropdown(prev => !prev);
        setIsDropdownOpen(false);
    }, []);

    const handleInputChange = useCallback((value) => {
        setSelectedValues(prevValues =>
            prevValues.includes(value)
                ? prevValues.filter(item => item !== value)
                : [...prevValues, value]
        );
    }, []);

    const handleOptionChange = useCallback((value) => {
        setSelectedOption(value);
        if (value === 'buy') {
            setSelectedValues(COMMERCIAL_PROPERTY_TYPES.buy.options);
        } else {
            setSelectedValues([]);
        }
        setSelectedLeaseOption('Office Spaces');
        setIsDropdownOpen(false);
        setSecondDropdown(value !== 'invest'); // Keep dropdown open for invest
    }, []);

    const handleLeaseOptionChange = useCallback((option) => {
        setSelectedLeaseOption(option);
    }, []);

    const handleLeaseSubOptionChange = useCallback((value) => {
        const isRadio = COMMERCIAL_PROPERTY_TYPES.lease.optionTypes[selectedLeaseOption] === 'radio';
        
        setSelectedLeaseSubValues(prev => ({
            ...prev,
            [selectedLeaseOption]: isRadio
                ? value
                : prev[selectedLeaseOption].includes(value)
                    ? prev[selectedLeaseOption].filter(item => item !== value)
                    : [...prev[selectedLeaseOption], value]
        }));
    }, [selectedLeaseOption]);

    const truncateText = useCallback((text, maxLength) => {
        return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
    }, []);

    const getSecondButtonLabel = useCallback(() => {
        if (selectedOption === 'buy') {
            if (selectedValues.length === 0) return 'Property Types';
            if (selectedValues.length === memoizedCurrentProperty.options.length) return 'All Commercial';
            if (selectedValues.length === 1) return truncateText(selectedValues[0], 20);
            return `${truncateText(selectedValues[0], 12)} +${selectedValues.length - 1} more`;
        } else if (selectedOption === 'lease') {
            const currentSubValues = selectedLeaseSubValues[selectedLeaseOption];
            if (COMMERCIAL_PROPERTY_TYPES.lease.optionTypes[selectedLeaseOption] === 'radio') {
                return currentSubValues ? truncateText(currentSubValues, 20) : 'Property Types';
            } else {
                if (currentSubValues.length === 0) return 'Property Types';
                if (currentSubValues.length === 1) return truncateText(currentSubValues[0], 20);
                return `${truncateText(currentSubValues[0], 12)} +${currentSubValues.length - 1} more`;
            }
        } else {
            return 'Investment Options'; // Label for invest option
        }
    }, [selectedOption, selectedValues, memoizedCurrentProperty, selectedLeaseSubValues, selectedLeaseOption, truncateText]);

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

    useEffect(() => {
        if (memoizedCurrentProperty.options.length > 0 && isDropdownOpen && selectedOption === 'buy') {
            setSelectedValues(memoizedCurrentProperty.options);
        }
    }, [isDropdownOpen, memoizedCurrentProperty, selectedOption]);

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
                        onClick={() => setSelectedValues([])}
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
    ), [memoizedCurrentProperty, selectedValues, handleInputChange, setActiveTab]);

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
                            setSelectedLeaseSubValues(prev => ({
                                ...prev,
                                [selectedLeaseOption]: isRadio ? '' : []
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
                                            : currentSubValues.includes(option)}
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
    }, [memoizedCurrentProperty, selectedLeaseOption, selectedLeaseSubValues, handleLeaseOptionChange, handleLeaseSubOptionChange, setActiveTab]);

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

    return (
        <div className="d-md-block d-none">
            <div className="search-box">
                <div ref={dropdownRef} className="position-relative">
                    <button className="dropdown-toggle custom-select propertyDropdown" onClick={toggleDropdown}>
                        {memoizedCurrentProperty.label}
                    </button>
                </div>
    
                {/* Always show the second dropdown button */}
                <div ref={secondDropdownRef} className="position-relative">
                    <button
                        className="dropdown-toggle custom-select propertyDropdown"
                        title={selectedValues.join(', ') || 'Select options'}
                        style={{ maxWidth: '180px', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}
                        onClick={toggleSecondDropdown}
                    >
                        {getSecondButtonLabel()}
                    </button>
                </div>
    
                <SearchComponent searchInput={searchInput} setSearchInput={setSearchInput} />
                <button className="search-btn" onClick={() => navigate('/search')}>Search</button>
            </div>
    
            <div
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
            </div>
    
            {(secondDropdown || selectedOption === 'invest') && (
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
                    <ExtraFiltersComponent selectedfilteredOption={selectedfilteredOption}/>
                </div>
            )}
        </div>
    );
};

export default CommercialSearchBar;