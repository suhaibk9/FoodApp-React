import React, { useEffect, useState } from 'react';
import RestaurantCard from './resturantCard';
import ShimmerCard from './Shimmer';
import { API_URL } from '../utils/constants';
import useOnlineStatus from '../utils/useOnelineStatus';
import { withVegLabel } from './resturantCard';

const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedSort, setSelectedSort] = useState('popularity');
  const Veg = withVegLabel(RestaurantCard);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const restaurantsData =
          data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;
        setRestaurants(restaurantsData);
        setAllRestaurants(restaurantsData);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);
    const filteredRestaurants = allRestaurants.filter((restaurant) =>
      restaurant.info.name.toLowerCase().includes(query)
    );
    setRestaurants(filteredRestaurants);
  };

  const handleSortChange = (event) => {
    const sortOption = event.target.value;
    setSelectedSort(sortOption);
    if (sortOption === 'popularity') {
      setRestaurants(allRestaurants);
    } else if (sortOption === 'highRate') {
      const highRatedRestaurants = allRestaurants.filter(
        (restaurant) => restaurant.info.avgRating > 4
      );
      setRestaurants(highRatedRestaurants);
    } else if (sortOption === 'descRating') {
      const sortedRestaurants = [...restaurants].sort(
        (a, b) => b.info.avgRating - a.info.avgRating
      );
      setRestaurants(sortedRestaurants);
    } else if (sortOption === 'ascRating') {
      const sortedRestaurants = [...restaurants].sort(
        (a, b) => a.info.avgRating - b.info.avgRating
      );
      setRestaurants(sortedRestaurants);
    }
  };

  const onlineStatus = useOnlineStatus();
  if (!onlineStatus) {
    return (
      <div className="offline-container">
        <div className="offline-message">
          <h1>📡 You are Offline</h1>
          <p>Please check your internet connection.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="res-card"
      className="page-container flex-1"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:items-center my-3 md:my-5 px-2 max-w-4xl mx-auto">
        <div className="relative flex-1 max-w-md w-full">
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search Restaurants..."
            value={searchQuery}
            onChange={handleSearch}
            data-testid="search-input"
            className="input-field pl-10 shadow-md"
          />
        </div>
        <select
          data-testid="sort-select"
          value={selectedSort}
          onChange={handleSortChange}
          className="input-field w-full sm:w-auto sm:max-w-[220px] cursor-pointer bg-white"
        >
          <option value="popularity">Sort By Popularity</option>
          <option value="highRate">High Rated (4.0+)</option>
          <option value="descRating">Rating (High → Low)</option>
          <option value="ascRating">Rating (Low → High)</option>
        </select>
      </div>

      {loading ? (
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 p-3 md:p-5">
          {Array.from({ length: 8 }).map((_, index) => (
            <ShimmerCard key={index} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 px-2 sm:px-4 max-w-7xl mx-auto">
          {restaurants.map((restaurant) => {
            if (restaurant.info.hasOwnProperty('veg')) {
              return (
                <Veg key={restaurant.info.id} restaurant={restaurant.info} />
              );
            } else {
              return (
                <RestaurantCard
                  key={restaurant.info.id}
                  restaurant={restaurant.info}
                />
              );
            }
          })}
        </div>
      )}

      {!loading && restaurants.length === 0 && (
        <div className="text-center py-10 px-4">
          <p className="text-xl text-gray-600">No restaurants found</p>
          <p className="text-gray-500 mt-2">Try a different search term</p>
        </div>
      )}
    </div>
  );
};

export default Body;
