import React, { useEffect, useState } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { useParams } from 'react-router-dom';
import { fetchGoogleMapDetails } from '../../../api/homePage';
import { motion } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';
import "../property.css";

const MapContainer = () => {
  const { id } = useParams();
  const [mapDetails, setMapDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);

  const defaultCenter = {
    lat: 22.5830,
    lng: 88.3372,
  };

  useEffect(() => {
    const loadMapData = async () => {
      try {
        const data = await fetchGoogleMapDetails(id);
        setMapDetails(data);
        const allChildren = data.map_details.map((item) => item.child);
        setSelectedFilters([...new Set(allChildren)]);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    loadMapData();
  }, [id]);

  if (loading) return <div className="text-center">Loading map data...</div>;
  if (error) return <div className="alert alert-danger">Error: {error}</div>;
  if (!mapDetails || !mapDetails.map_details?.length) return <div className="alert alert-warning">No map data available</div>;

  const groupedFilters = mapDetails.map_details.reduce((acc, curr) => {
    if (!acc[curr.parent]) acc[curr.parent] = new Set();
    acc[curr.parent].add(curr.child);
    return acc;
  }, {});

  const handleCheckboxChange = (child) => {
    setSelectedMarker(null);
    setSelectedFilters((prev) =>
      prev.includes(child)
        ? prev.filter((c) => c !== child)
        : [...prev, child]
    );
  };

  const filteredMarkers = mapDetails.map_details.filter((item) =>
    selectedFilters.includes(item.child)
  );

  return (
    <div className="map-container">
      <div className="visual-showcase">
        <h2>Location Advantages</h2>
      </div>
      <div className="row g-3">
        <div className="col-lg-3 col-md-12">
          <button
            className="filter-toggle btn btn-outline-primary d-lg-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#filterSidebar"
            aria-expanded="false"
            aria-controls="filterSidebar"
          >
            Show Filters
          </button>
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="sidebar collapse d-lg-block"
            id="filterSidebar"
          >
            <h5>🗺️ Filter Nearby Locations</h5>
            {Object.entries(groupedFilters).map(([parent, children]) => (
              <div key={parent} className="filter-group">
                <strong>{parent}</strong>
                {[...children].map((child) => (
                  <div key={child} className="filter-item form-check">
                    <label className="form-check-label">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={selectedFilters.includes(child)}
                        onChange={() => handleCheckboxChange(child)}
                      />
                      {child}
                    </label>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
        <div className="map-wrapper col-lg-9 col-md-12">
          <LoadScript
            googleMapsApiKey={mapDetails.MAP_API_KEY}
            libraries={['marker']}
            version="beta"
            loading="async"
            solutionChannel="GMP_CCS_complexmarkers_v3"
          >
            <GoogleMap
              mapContainerStyle={{ width: '100%', height: '100%' }}
              center={defaultCenter}
              zoom={12}
              onClick={() => setSelectedMarker(null)}
            >
              {filteredMarkers.map((location) => (
                <Marker
                  key={location.id}
                  position={{
                    lat: parseFloat(location.lat),
                    lng: parseFloat(location.long),
                  }}
                  title={location.name}
                  icon="http://maps.google.com/mapfiles/ms/icons/red-dot.png"
                  onClick={() => setSelectedMarker(location)}
                />
              ))}
              {selectedMarker && (
                <InfoWindow
                  position={{
                    lat: parseFloat(selectedMarker.lat),
                    lng: parseFloat(selectedMarker.long),
                  }}
                  onCloseClick={() => setSelectedMarker(null)}
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="info-window"
                  >
                    <h6>{selectedMarker.name}</h6>
                    <small>{selectedMarker.child} ({selectedMarker.parent})</small>
                  </motion.div>
                </InfoWindow>
              )}
            </GoogleMap>
          </LoadScript>
        </div>
      </div>
    </div>
  );
};

export default MapContainer;