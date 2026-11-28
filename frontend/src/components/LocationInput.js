import React, { useId, useState } from 'react';
import './LocationInput.css';

function LocationInput({ location, setLocation }) {
  const fieldId = useId();
  const [locating, setLocating] = useState(false);
  const [message, setMessage] = useState('');

  const handleUseCurrentLocation = () => {
    const fallback = 'Enter a city, address, or ZIP code.';
    if (!navigator.geolocation) {
      setMessage(`Location is unavailable. ${fallback}`);
      return;
    }

    setLocating(true);
    setMessage('');
    const requestedFrom = location;
    const handleFailure = () => {
      setMessage(`Could not get your location. ${fallback}`);
      setLocating(false);
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position?.coords ?? {};
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
            Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
          handleFailure();
          return;
        }
        setLocation((current) => current === requestedFrom ? `${latitude}, ${longitude}` : current);
        setLocating(false);
      },
      handleFailure,
      { timeout: 10000 }
    );
  };

  return (
    <div className="location-control">
      <label className="field-label" htmlFor={fieldId}>Location</label>
      <div className="location-input">
        <input
          id={fieldId}
          type="text"
          placeholder="City, address, or zip code"
          autoComplete="off"
          maxLength={120}
          value={location}
          onChange={(event) => {
            setLocation(event.target.value);
            setMessage('');
          }}
          className="location-field"
        />
        <button type="button" className="location-button" onClick={handleUseCurrentLocation} disabled={locating}>
          {locating ? 'Finding location…' : 'Use My Location'}
        </button>
      </div>
      <p className="form-message" role="status">{message}</p>
    </div>
  );
}

export default LocationInput;
