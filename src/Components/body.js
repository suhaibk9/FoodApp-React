import React, { useMemo, useState } from 'react';
import RestaurantCard, { withVegLabel } from './resturantCard';
import Thali from './Thali';
import ShimmerCard from './Shimmer';
import { LoadError, SlowNotice } from './StatusMessage';
import { ScrollWords } from '../motion';
import { API_URL } from '../utils/constants';
import { closeKeyboardOnEnter } from '../utils/closeKeyboard';
import useFetch from '../utils/useFetch';
import useOnlineStatus from '../utils/useOnelineStatus';

const VegRestaurantCard = withVegLabel(RestaurantCard);

const parseRestaurants = (response) => {
  const list = (response?.data?.cards || [])
    .map((entry) => entry?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    .find((restaurants) => restaurants?.length > 0);
  if (!list) throw new Error('No restaurants in the response');
  return list.map((entry) => entry.info);
};

// New restaurants have no rating yet; they sort last either way.
const byRating = (direction) => (a, b) => {
  if (!a.avgRating || !b.avgRating)
    return a.avgRating ? -1 : b.avgRating ? 1 : 0;
  return direction * (a.avgRating - b.avgRating);
};

const getVisible = (restaurants, query, sort) => {
  const text = query.trim().toLowerCase();
  const matches = restaurants.filter(
    ({ name, cuisines = [] }) =>
      name.toLowerCase().includes(text) ||
      cuisines.some((cuisine) => cuisine.toLowerCase().includes(text)),
  );
  if (sort === 'highRate') return matches.filter((r) => r.avgRating >= 4);
  if (sort === 'descRating') return matches.sort(byRating(-1));
  if (sort === 'ascRating') return matches.sort(byRating(1));
  return matches;
};

const Body = () => {
  const { status, data, slow, retry } = useFetch(API_URL, parseRestaurants);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSort, setSelectedSort] = useState('popularity');
  const onlineStatus = useOnlineStatus();

  const restaurants = useMemo(
    () => getVisible(data || [], searchQuery, selectedSort),
    [data, searchQuery, selectedSort],
  );

  if (!onlineStatus && !data) {
    return (
      <main className="page-container">
        <div className="message" role="alert">
          <h1 className="message-title">You are offline</h1>
          <p className="message-text">Please check your internet connection.</p>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="home-hero">
        <div className="shell home-grid">
          <div className="home-copy">
            <h1 className="home-title">Restaurants in Bangalore</h1>
            <div className="list-controls">
              <input
                type="search"
                placeholder="Search by name or cuisine"
                aria-label="Search by name or cuisine"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={closeKeyboardOnEnter}
                enterKeyHint="search"
                data-testid="search-input"
                className="input-field"
              />
              <select
                data-testid="sort-select"
                aria-label="Sort restaurants"
                value={selectedSort}
                onChange={(event) => setSelectedSort(event.target.value)}
                className="input-field sm:w-auto cursor-pointer"
              >
                <option value="popularity">Sort by popularity</option>
                <option value="highRate">Rated 4.0 and above</option>
                <option value="descRating">Rating: high to low</option>
                <option value="ascRating">Rating: low to high</option>
              </select>
            </div>
          </div>
          <Thali restaurants={data || []} />
        </div>
      </div>

      <div className="page-container">
        <h2 className="sr-only">All restaurants</h2>
        {status === 'loading' && (
          <div aria-busy="true">
            {slow && <SlowNotice />}
            <p className="sr-only" role="status">
              Loading restaurants
            </p>
            <div className="restaurant-grid">
              {Array.from({ length: 8 }).map((_, index) => (
                <ShimmerCard key={index} />
              ))}
            </div>
          </div>
        )}

        {status === 'error' && (
          <LoadError what="the restaurants" onRetry={retry} />
        )}

        {status === 'success' && restaurants.length > 0 && (
          <div className="restaurant-grid">
            {restaurants.map((restaurant) => (
              <VegRestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}

        {status === 'success' && restaurants.length === 0 && (
          <div className="message" role="status">
            <h2 className="message-title">No restaurants found</h2>
            <p className="message-text">
              Try a different search or sort option.
            </p>
            <button
              type="button"
              className="btn-secondary mt-5"
              onClick={() => {
                setSearchQuery('');
                setSelectedSort('popularity');
              }}
            >
              Show all restaurants
            </button>
          </div>
        )}
      </div>

      <div className="statement">
        <ScrollWords>
          Pick a restaurant, fill a cart and pay with a test card. This is a
          demo, so no food is on its way.
        </ScrollWords>
      </div>
    </main>
  );
};

export default Body;
