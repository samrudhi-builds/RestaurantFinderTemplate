import React, { useState } from 'react';
import './LocationInput.css';

function LocationInput({ location, setLocation }) {
  const [locating, setLocating] = useState(false);
  const [locationMessage, setLocationMessage] = useState('');

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage('Location is unavailable. Enter a city, address, or ZIP code.');
      return;
    }

    setLocating(true);
    setLocationMessage('');
    const requestedFrom = location;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation((current) => current === requestedFrom
          ? `${coords.latitude}, ${coords.longitude}`
          : current);
        setLocating(false);
      },
      () => {
        setLocationMessage('Could not get your location. Enter a city, address, or ZIP code.');
        setLocating(false);
      },
      { timeout: 10000 }
    );
  };

  return (
    <>
      <div className="location-input">
        <input
          type="text"
          aria-label="Location"
          placeholder="City, address, or zip code"
          value={location}
          onChange={(event) => {
            setLocation(event.target.value);
            setLocationMessage('');
          }}
          className="location-field"
        />
        <button
          onClick={handleUseCurrentLocation}
          className="location-button"
          type="button"
          disabled={locating}
        >
          {locating ? 'Finding location…' : 'Use My Location'}
        </button>
      </div>
      {locationMessage && <p role="status">{locationMessage}</p>}
    </>
  );
}

export default LocationInput;
