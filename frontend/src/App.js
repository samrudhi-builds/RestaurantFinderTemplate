import React, { useState } from 'react';
import './App.css';
import RestaurantList from './components/RestaurantList';
import SearchBar from './components/Searchbar';
import LocationInput from './components/LocationInput';
import Header from './components/Header';
import sampleRestaurants from './restaurants';

const distance = (restaurant) => Number.isFinite(restaurant.distance)
  ? restaurant.distance
  : Infinity;

function App() {
  const [location, setLocation] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [restaurants, setRestaurants] = useState(null);
  const [showLocationError, setShowLocationError] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();
    if (!location.trim()) {
      setShowLocationError(true);
      return;
    }

    setShowLocationError(false);
    const query = searchQuery.trim().toLowerCase();
    const matches = sampleRestaurants.filter((restaurant) => {
      const menu = Array.isArray(restaurant.menuHighlights) ? restaurant.menuHighlights : [];
      return !query || [restaurant.name, restaurant.cuisine, ...menu].some(
        (value) => typeof value === 'string' && value.toLowerCase().includes(query)
      );
    });
    setRestaurants(matches.sort((a, b) => distance(a) - distance(b)));
  };

  return (
    <div className="App">
      <Header />
      <main className="container">
        <form className="search-section" aria-labelledby="search-heading" onSubmit={handleSearch}>
          <h2 id="search-heading">Where are you eating?</h2>
          <p className="search-description">The restaurants and distances in this demo are sample data.</p>
          <LocationInput location={location} setLocation={setLocation} />
          {showLocationError && !location.trim() && (
            <p className="form-message" role="alert">Enter a city, address, or ZIP code, or use your current location.</p>
          )}
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <button className="search-button" type="submit">Find Restaurants</button>
        </form>

        {restaurants !== null && restaurants.length > 0 && (
          <section className="results-section" aria-labelledby="results-heading">
            <h2 id="results-heading" aria-live="polite">
              We found {restaurants.length} place{restaurants.length !== 1 ? 's' : ''}
            </h2>
            <RestaurantList restaurants={restaurants} />
          </section>
        )}

        {restaurants !== null && restaurants.length === 0 && (
          <div className="no-results" role="status">
            <h2>No matching restaurants</h2>
            <p>Try a different name, cuisine, or menu item. Clear the search to see all samples.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
