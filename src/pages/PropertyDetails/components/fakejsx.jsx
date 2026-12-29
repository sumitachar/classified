import React, { useEffect, useRef, useState, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { fetchGoogleMapDetails } from '../../../api/homePage';

const GoogleMaps = () => {
  const { id } = useParams();
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const mapInstanceRef = useRef(null);
  const googleMapsScriptRef = useRef(null);

  const [mapData, setMapData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [mapLoaded, setMapLoaded] = useState(false);
  const [activeMarker, setActiveMarker] = useState(null);
  const [isPanelOpen, setIsPanelOpen] = useState(true);

  // Initialize checkedItems state with all items unchecked
  const initializeCheckedItems = useCallback((data) => {
    const initialCheckedItems = {};
    
    data.map_details.forEach((item) => {
      // Parent checkbox - default unchecked
      initialCheckedItems[item.parent] = false;
      // Child checkbox (format: "parent-child") - default unchecked
      initialCheckedItems[`${item.parent}-${item.child}`] = false;
    });
    
    setCheckedItems(initialCheckedItems);
  }, []);

  // Get appropriate icon for marker
  const getIconForChildType = useCallback((childType) => {
    const icons = {
      railway: 'https://maps.google.com/mapfiles/ms/icons/rail.png',
      atm: 'https://maps.google.com/mapfiles/ms/icons/dollar.png',
      hospital: 'https://maps.google.com/mapfiles/ms/icons/hospitals.png',
      'Blood Bank': 'https://maps.google.com/mapfiles/ms/icons/health.png',
      default: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
    };
    return icons[childType] || icons.default;
  }, []);

  // Initialize the map (without markers by default)
  const initMap = useCallback(() => {
    if (!window.google || !window.google.maps || !mapRef.current || !mapData) {
      return;
    }
    // Clear existing markers if any
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];

    // Create map instance
    const map = new window.google.maps.Map(mapRef.current, {
      zoom: 12,
      center: {
        lat: parseFloat(mapData.map_details[0].lat),
        lng: parseFloat(mapData.map_details[0].long),
      },
    });
    mapInstanceRef.current = map;
    setMapLoaded(true);
  }, [mapData]);

  // Update markers when checkedItems change
  const updateMarkers = useCallback(() => {
    if (!window.google || !window.google.maps || !mapInstanceRef.current || !mapData) {
      return;
    }

    // Clear existing markers
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];

    const bounds = new window.google.maps.LatLngBounds();
    let hasVisibleMarkers = false;

    mapData.map_details.forEach((location) => {
      if (!location.lat || !location.long) return;

      // Only create marker if its checkbox is checked
      if (checkedItems[`${location.parent}-${location.child}`]) {
        const position = {
          lat: parseFloat(location.lat),
          lng: parseFloat(location.long),
        };

        const icon = getIconForChildType(location.child);

        const marker = new window.google.maps.Marker({
          position,
          map: mapInstanceRef.current,
          title: location.name,
          icon,
          parent: location.parent,
          child: location.child,
          animation: window.google.maps.Animation.DROP,
        });

        bounds.extend(position);
        markersRef.current.push(marker);
        hasVisibleMarkers = true;

        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div class="p-2">
              <h6 class="mb-1">${location.name}</h6>
              <div class="d-flex justify-content-between">
                <small class="text-muted">${location.parent}</small>
                <small class="text-muted">${location.child}</small>
              </div>
            </div>
          `,
        });

        marker.addListener('click', () => {
          infoWindow.open(mapInstanceRef.current, marker);
          setActiveMarker(location.name);
          marker.setAnimation(window.google.maps.Animation.BOUNCE);
          setTimeout(() => {
            marker.setAnimation(null);
          }, 1500);
        });
      }
    });

    // Adjust map view to show visible markers
    if (hasVisibleMarkers) {
      mapInstanceRef.current.fitBounds(bounds, {
        top: 50,
        right: 50,
        bottom: 50,
        left: isPanelOpen ? 350 : 50,
      });
    }
  }, [mapData, checkedItems, getIconForChildType, isPanelOpen]);

  // Fetch map data from API
  useEffect(() => {
    setLoading(true);
    setError(null);

    fetchGoogleMapDetails(id)
      .then((res) => {
        if (res && res.map_details && res.map_details.length > 0) {
          setMapData(res);
          initializeCheckedItems(res);
          setLoading(false);
        } else {
          throw new Error('No map data found');
        }
      })
      .catch((err) => {
        console.error('Error fetching map data:', err);
        setError(err.message || 'Failed to fetch map data');
        setLoading(false);
      });
  }, [id, initializeCheckedItems]);

  // Load Google Maps API script
  useEffect(() => {
    if (!mapData || !mapData.MAP_API_KEY) return;

    const loadGoogleMaps = () => {
      // Check if script is already loaded
      if (window.google && window.google.maps) {
        initMap();
        return;
      }

      // Check if script is already being loaded
      if (document.getElementById('google-maps-script')) {
        return;
      }

      // Create a global callback that will call our initMap
      window.initMapCallback = () => {
        initMap();
      };

      // Load the script with async and defer
      const script = document.createElement('script');
      script.id = 'google-maps-script';
      script.src = `https://maps.googleapis.com/maps/api/js?key=${mapData.MAP_API_KEY}&callback=initMapCallback`;
      script.async = true;
      script.defer = true;
      
      script.onerror = () => {
        setError('Failed to load Google Maps API');
        setMapLoaded(false);
      };

      googleMapsScriptRef.current = script;
      document.body.appendChild(script);
    };

    loadGoogleMaps();

    // Cleanup
    return () => {
      // Remove the global callback
      if (window.initMapCallback) {
        delete window.initMapCallback;
      }

      if (googleMapsScriptRef.current) {
        document.body.removeChild(googleMapsScriptRef.current);
        googleMapsScriptRef.current = null;
      }
      markersRef.current.forEach((marker) => marker.setMap(null));
      markersRef.current = [];
      mapInstanceRef.current = null;
    };
  }, [mapData, initMap]);

  // Update markers when checkedItems changes
  useEffect(() => {
    if (mapLoaded) {
      updateMarkers();
    }
  }, [checkedItems, mapLoaded, updateMarkers]);

  // Handle checkbox changes
  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    
    // If it's a parent checkbox, update all its children
    if (name in checkedItems && !name.includes('-')) {
      setCheckedItems(prev => {
        const newState = {...prev};
        newState[name] = checked;
        
        // Update all children of this parent
        Object.keys(newState).forEach(key => {
          if (key.startsWith(`${name}-`)) {
            newState[key] = checked;
          }
        });
        
        return newState;
      });
    } else {
      setCheckedItems(prev => ({
        ...prev,
        [name]: checked,
      }));
    }
  };

  // Organize child items by parent
  const childsPerParent = mapData?.map_details?.reduce((acc, item) => {
    if (!item.parent) return acc;
    if (!acc[item.parent]) {
      acc[item.parent] = new Set();
    }
    if (item.child) {
      acc[item.parent].add(item.child);
    }
    return acc;
  }, {}) || {};

  // Convert Sets to Arrays
  Object.keys(childsPerParent).forEach((parent) => {
    childsPerParent[parent] = Array.from(childsPerParent[parent]);
  });

  return (
    <div className="container-fluid p-0" style={{ maxWidth: '1400px' }}>
      <div className="row g-0">
        <AnimatePresence>
          {isPanelOpen && (
            <motion.div
              className="col-md-4"
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="card shadow-sm h-100 rounded-0 border-end">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="card-title mb-0 text-primary">
                      <i className="bi bi-geo-alt-fill me-2"></i>Localities
                    </h5>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setIsPanelOpen(false)}
                    >
                      <i className="bi bi-chevron-left"></i>
                    </button>
                  </div>

                  {error && (
                    <div className="alert alert-danger">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      {error}
                    </div>
                  )}

                  {loading ? (
                    <div className="text-center py-4">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="mt-2">Loading map data...</p>
                    </div>
                  ) : (
                    <>
                      {Object.keys(childsPerParent).map((parent) => (
                        <div key={parent} className="mb-4">
                          <div className="form-check mb-2">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id={parent}
                              name={parent}
                              checked={!!checkedItems[parent]}
                              onChange={handleCheckboxChange}
                            />
                            <label
                              className="form-check-label d-flex align-items-center"
                              htmlFor={parent}
                            >
                              <i className={getParentIcon(parent) + ' me-2'}></i>
                              <strong>{parent}</strong>
                            </label>
                          </div>

                          <div className="ms-4">
                            {childsPerParent[parent].map((child) => (
                              <div className="form-check mb-1" key={`${parent}-${child}`}>
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id={`${parent}-${child}`}
                                  name={`${parent}-${child}`}
                                  checked={!!checkedItems[`${parent}-${child}`]}
                                  onChange={handleCheckboxChange}
                                />
                                <label className="form-check-label" htmlFor={`${parent}-${child}`}>
                                  {child}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </>
                  )}

                  {activeMarker && (
                    <motion.div
                      className="alert alert-info mt-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <strong>Selected:</strong> {activeMarker}
                        </div>
                        <button
                          type="button"
                          className="btn-close"
                          onClick={() => setActiveMarker(null)}
                        ></button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={isPanelOpen ? 'col-md-8' : 'col-md-12'}>
          <div className="position-relative h-100">
            {!isPanelOpen && (
              <motion.button
                className="btn btn-primary btn-sm position-absolute"
                style={{ top: '20px', left: '20px', zIndex: 1000 }}
                onClick={() => setIsPanelOpen(true)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <i className="bi bi-chevron-right me-1"></i> Show Filters
              </motion.button>
            )}

            <div className="card shadow-sm h-100 rounded-0 border-0">
              <div className="card-body p-0" style={{ height: 'calc(100vh - 20px)' }}>
                {error ? (
                  <div className="d-flex flex-column justify-content-center align-items-center h-100 bg-light p-4">
                    <i className="bi bi-exclamation-triangle-fill text-danger mb-3" style={{ fontSize: '2rem' }}></i>
                    <h5 className="text-center">{error}</h5>
                    <button 
                      className="btn btn-primary mt-3"
                      onClick={() => window.location.reload()}
                    >
                      Try Again
                    </button>
                  </div>
                ) : !mapLoaded ? (
                  <motion.div
                    className="d-flex flex-column justify-content-center align-items-center h-100 bg-light p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
                      <span className="visually-hidden">Loading map...</span>
                    </div>
                    <h5 className="text-center">Loading Map...</h5>
                  </motion.div>
                ) : (
                  <div
                    id="map"
                    ref={mapRef}
                    style={{
                      height: '100%',
                      width: '100%',
                      minHeight: '500px',
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function getParentIcon(parent) {
  const icons = {
    Necessities: 'bi bi-basket2-fill text-warning',
    Essentials: 'bi bi-capsule-fill text-success',
    Entertainment: 'bi bi-film text-danger',
    Commute: 'bi bi-bus-front text-info',
    default: 'bi bi-geo-alt text-primary',
  };
  return icons[parent] || icons.default;
}

export default GoogleMaps;