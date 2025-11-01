import React from 'react';
import MapView from '../components/MapView';

const Map = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Map View</h1>
      <p>Explore locations with our interactive map.</p>
      <MapView />
    </div>
  );
};

export default Map;
