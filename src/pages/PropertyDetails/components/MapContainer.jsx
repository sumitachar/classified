import React, { useEffect, useState } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { fetchGoogleMapDetails } from '../../../api/homePage';
import { motion } from 'framer-motion';

const MapContainer = ({ id }) => {
  const [mapDetails, setMapDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);

  const containerStyle = {
    width: '100%',
    height: '600px',
  };

  const defaultCenter = {
    lat: 22.5830,
    lng: 88.3372,
  };

  useEffect(() => {
    if (!id) return;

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

  if (loading) return <div>Loading map data...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!mapDetails?.map_details?.length) return <div>No map data available</div>;

  const groupedFilters = mapDetails.map_details.reduce((acc, curr) => {
    if (!acc[curr.parent]) acc[curr.parent] = new Set();
    acc[curr.parent].add(curr.child);
    return acc;
  }, {});

  const handleCheckboxChange = (child) => {
    setSelectedMarker(null);
    setSelectedFilters((prev) =>
      prev.includes(child) ? prev.filter((c) => c !== child) : [...prev, child]
    );
  };

  const filteredMarkers = mapDetails.map_details.filter((item) =>
    selectedFilters.includes(item.child)
  );

  return (
    <>
      <div className="visual-showcase mb-4">
        <h2>Location Advantages</h2>
      </div>
      <div className='MapsMain' style={{ display: 'flex', gap: '1rem' }}>
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
          className='mapFilter'
        >
          <h5 style={{ fontWeight: 600, marginBottom: '1rem', color: '#333' }}>
            🗺️ Filter Nearby Locations
          </h5>
          {Object.entries(groupedFilters).map(([parent, children]) => (
            <div key={parent} style={{ marginBottom: '1.5rem' }}>
              <strong style={{ color: '#555' }}>{parent}</strong>
              {[...children].map((child) => (
                <div key={child} style={{ marginTop: '6px' }}>
                  <label style={{ cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={selectedFilters.includes(child)}
                      onChange={() => handleCheckboxChange(child)}
                      style={{ marginRight: '8px' }}
                    />
                    {child}
                  </label>
                </div>
              ))}
            </div>
          ))}
        </motion.div>

        <div style={{ flex: 1 }} className='googleMap'>
          <LoadScript
            googleMapsApiKey={mapDetails.MAP_API_KEY}
            libraries={['marker']}
          >
            <GoogleMap
              mapContainerStyle={containerStyle}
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
                  >
                    <h6 style={{ margin: 0, color: '#d32f2f' }}>{selectedMarker.name}</h6>
                    <small>{selectedMarker.child} ({selectedMarker.parent})</small>
                  </motion.div>
                </InfoWindow>
              )}
            </GoogleMap>
          </LoadScript>
        </div>
      </div>
    </>
  );
};

export default MapContainer;
