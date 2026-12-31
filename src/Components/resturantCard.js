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
      <div className="restaurant-card-image">
        <img src={imageUrl} alt="Restaurant Logo" loading="lazy" />
      </div>
      <div className="pt-4">
        <h3 className="restaurant-name truncate" title={restaurant.name}>
          {restaurant.name}
        </h3>
        <p className="mt-1 truncate text-soft">
          {(restaurant.cuisines || []).join(', ')}
        </p>
        <p className="truncate text-soft">{place}</p>
        <div className="mt-1 flex items-center justify-between gap-4">
          <p className="font-semibold">{restaurant.costForTwo}</p>
          <p className="flex flex-shrink-0 items-center gap-1 font-bold">
            {restaurant.avgRating ? (
              <>
                <span aria-hidden="true">★</span>
                <span>{`${restaurant.avgRating} stars`}</span>
              </>
            ) : (
              <span>New</span>
            )}
          </p>
        </div>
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
