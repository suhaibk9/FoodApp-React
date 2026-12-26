import React from 'react';
import { CDN_URL } from '../utils/constants';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  const imageUrl = `${CDN_URL}${restaurant.cloudinaryImageId}`;
  const place = [restaurant.areaName, restaurant.sla?.slaString]
    .filter(Boolean)
    .join(' · ');

  return (
    <Link
      data-testid="res-card"
      to={`/resturant/${restaurant.id}`}
      className="restaurant-card"
    >
      <img
        className="restaurant-card-image"
        src={imageUrl}
        alt="Restaurant Logo"
        loading="lazy"
      />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-lg font-bold leading-snug text-stone-900 line-clamp-2">
          {restaurant.name}
        </h3>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-stone-800">
          {restaurant.avgRating ? (
            <>
              <span aria-hidden="true" className="text-orange-600">
                ★
              </span>
              <span>{`${restaurant.avgRating} stars`}</span>
            </>
          ) : (
            <span>New</span>
          )}
        </p>
        <p className="text-sm text-stone-600 line-clamp-2">
          {(restaurant.cuisines || []).join(', ')}
        </p>
        {place && <p className="text-sm text-stone-600">{place}</p>}
        <p className="mt-auto pt-2 text-sm font-semibold text-stone-800">
          {restaurant.costForTwo}
        </p>
      </div>
    </Link>
  );
};

export const withVegLabel = (Card) => {
  const Veg = ({ restaurant }) => (
    <div className="relative h-full">
      {restaurant.veg && <span className="veg-badge">Veg</span>}
      <Card restaurant={restaurant} />
    </div>
  );
  return Veg;
};

export default RestaurantCard;
