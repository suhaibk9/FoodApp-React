import React from 'react';
import { CDN_URL } from '../utils/constants';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  const imageUrl = `${CDN_URL}${restaurant.cloudinaryImageId}`;

  return (
    <Link
      data-testid="res-card"
      to={`/resturant/${restaurant.id}`}
      className="no-underline text-inherit block"
    >
      <div className="restaurant-card h-auto min-h-[280px] sm:min-h-[320px] md:h-96">
        <img
          className="w-full h-36 sm:h-40 object-cover rounded-lg"
          src={imageUrl}
          alt="Restaurant Logo"
        />
        <div className="flex flex-col items-start w-full mt-2 p-1 h-full justify-between flex-1">
          <h3 className="m-1 text-left w-full text-base sm:text-lg font-bold text-gray-800 line-clamp-2">
            {restaurant.name}
          </h3>
          <div className="flex items-center m-1 text-left w-full text-sm text-gray-700">
            <span className="text-yellow-500 mr-1">★</span>
            {restaurant.avgRating} stars
          </div>
          <h4 className="m-1 text-left w-full text-xs sm:text-sm text-gray-600 line-clamp-2">
            {restaurant.cuisines.join(', ')}
          </h4>
          <h4 className="m-1 text-left w-full text-sm font-semibold text-gray-700 mt-auto">
            {restaurant.costForTwo}
          </h4>
        </div>
      </div>
    </Link>
  );
};

export const withVegLabel = (RestaurantCard) => {
  const Veg = ({ restaurant }) => {
    return (
      <div className="relative">
        {restaurant.hasOwnProperty('veg') && restaurant.veg && (
          <div className="absolute top-4 left-4 sm:left-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold z-20 shadow-md">
            Veg
          </div>
        )}
        <RestaurantCard restaurant={restaurant} />
      </div>
    );
  };
  return Veg;
};

export default RestaurantCard;
