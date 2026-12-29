import React, { useEffect, useRef, useState } from 'react';
import MapContainer from './MapContainer';
import AmenitiesItems from './AmenitiesItems';
import FloorPlans from './FloorPlans';
import RelatedProject from './RelatedProject';
import AmenitiesImage from './AmenitiesImage';
import OverviewSection from './OverviewSection';
import Specification from './Specification';

const PropertyTabs = ({ property }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const tabsContainerRef = useRef(null);
    const tabRefs = useRef({});

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'amenitiesItem', label: 'Amenities Item' },
        { id: 'amenitiesImage', label: 'Amenities Image' },
        { id: 'localities', label: 'Localities' },
        { id: 'floorplans', label: 'Floorplans' },
        { id: 'specification', label: 'Specification' },
        { id: 'related', label: 'Related Projects' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            const tabsContainer = tabsContainerRef.current;
            if (!tabsContainer) return;

            const stickyOffset = tabsContainer.offsetTop;
            if (window.scrollY >= stickyOffset) {
                tabsContainer.classList.add('sticky');
            } else {
                tabsContainer.classList.remove('sticky');
            }

            const scrollPosition = window.scrollY + 150; 
            for (const tab of tabs) {
                const section = tabRefs.current[tab.id];
                if (section) {
                    const sectionTop = section.offsetTop;
                    const sectionBottom = sectionTop + section.offsetHeight;

                    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                        setActiveTab(tab.id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
        const element = tabRefs.current[tabId];
        if (element) {
            const headerOffset = 100;
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="col-12 mt-4">
            <div className="sticky-tabs-container" ref={tabsContainerRef}>
                <ul className="nav nav-tabs nav-tabs-custom" id="propertyTabs" role="tablist">
                    {tabs.map((tab) => (
                        <li className="nav-item" role="presentation" key={tab.id}>
                            <button
                                className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                                type="button"
                                onClick={() => handleTabClick(tab.id)}
                            >
                                {tab.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="tab-content-visible">
                <section
                    id="overview"
                    ref={el => tabRefs.current['overview'] = el}
                    className="section-content mt-5"
                >
                    <OverviewSection property={property}/>
                </section>

                <section
                    id="amenitiesItem"
                    ref={el => tabRefs.current['amenitiesItem'] = el}
                    className="section-content mt-5"
                >
                    <AmenitiesItems ItemsValue={property?.amenity} />
                </section>

                <section
                    id="amenitiesImage"
                    ref={el => tabRefs.current['amenitiesImage'] = el}
                    className="section-content mt-5"
                >
                    {property?.medias && property.medias.length > 0 && (
                        <AmenitiesImage ItemsValue={property?.medias} />
                    )}
                </section>

                <section
                    id="localities"
                    ref={el => tabRefs.current['localities'] = el}
                    className="section-content mt-5"
                >
                    {property?.id && <MapContainer id={property.id} />}
                </section>

                <section
                    id="floorplans"
                    ref={el => tabRefs.current['floorplans'] = el}
                    className="section-content mt-5"
                >
                    <FloorPlans ItemsValue={property?.medias} />
                </section>

                <section
                    id="specification"
                    ref={el => tabRefs.current['specification'] = el}
                    className="section-content mt-5"
                >
                    <Specification property={property} />
                </section>

                <section
                    id="related"
                    ref={el => tabRefs.current['related'] = el}
                    className="section-content mt-5"
                >
                    <RelatedProject />
                </section>
            </div>
        </div>
    );
};

export default PropertyTabs;
