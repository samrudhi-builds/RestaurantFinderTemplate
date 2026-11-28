import React, { useId, useState } from 'react';
import './RestaurantCard.css';

function RestaurantCard({ restaurant }) {
  const { name, cuisine, rating, distance, price, address, image, imageAlt } = restaurant;
  const [showMenu, setShowMenu] = useState(false);
  const [failedImage, setFailedImage] = useState(null);
  const menuId = useId();
  const highlights = Array.isArray(restaurant.menuHighlights)
    ? restaurant.menuHighlights.filter((item) => typeof item === 'string' && item.trim())
    : [];

  return (
    <article className="restaurant-card">
      <div className="restaurant-photo">
        {image && image !== failedImage ? (
          <img src={image} alt={imageAlt || name || 'Restaurant photo'} width={720} height={480}
            loading="lazy" decoding="async" className="restaurant-image" onError={() => setFailedImage(image)} />
        ) : (
          <span className="photo-fallback">Photo unavailable</span>
        )}
      </div>
      <div className="restaurant-info">
        <div className="restaurant-header">
          <h3>{name || 'Unnamed restaurant'}</h3>
          {price && <span className="price" aria-label={`Price range ${price}`}>{price}</span>}
        </div>
        <div className="restaurant-meta">
          {cuisine && <span className="cuisine">{cuisine}</span>}
          {Number.isFinite(rating) && <span className="rating" aria-label={`Rated ${rating} out of 5`}>★ {rating}</span>}
          {Number.isFinite(distance) && <span className="distance">{distance} mi</span>}
        </div>
        {address && <p className="address">{address}</p>}
        {highlights.length > 0 && (
          <>
            <button type="button" className="menu-button" aria-expanded={showMenu} aria-controls={menuId}
              onClick={() => setShowMenu((open) => !open)}>
              {showMenu ? 'Hide menu' : "See what's good here"}
            </button>
            <div id={menuId} className="menu-highlights" hidden={!showMenu}>
              <h4>Popular items</h4>
              <ul>{highlights.map((item, index) => <li key={index}>{item}</li>)}</ul>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export default RestaurantCard;
