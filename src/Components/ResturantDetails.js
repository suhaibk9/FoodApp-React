import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import MenuItem from './MenuItem';
import { LoadError, SlowNotice } from './StatusMessage';
import { closeKeyboardOnEnter } from '../utils/closeKeyboard';
import useResturantMenu from '../utils/useResturantMenu';
import { isInStock } from '../utils/parseMenu';
import {
  addItem,
  clearCart,
  decrementQuantity,
  incrementQuantity,
  setRestaurantName,
} from '../utils/cartSlice';

const filterSections = (sections, { query, vegOnly, inStockOnly }) => {
  const text = query.trim().toLowerCase();
  const matches = (item) =>
    (!text || item.name.toLowerCase().includes(text)) &&
    (!vegOnly || item.isVeg === 1) &&
    (!inStockOnly || isInStock(item));

  return sections
    .map((section, index) => ({
      ...section,
      key: index,
      groups: section.groups
        .map((group) => ({ ...group, items: group.items.filter(matches) }))
        .filter((group) => group.items.length > 0),
    }))
    .filter((section) => section.groups.length > 0);
};

const countItems = (section) =>
  section.groups.reduce((total, group) => total + group.items.length, 0);

const RestaurantDetails = () => {
  const { id } = useParams();
  const { status, data, slow, retry } = useResturantMenu(id);

  if (status === 'loading') {
    return (
      <main className="page-container" aria-busy="true">
        <div>
          {slow && <SlowNotice />}
          <p className="sr-only" role="status">
            Loading menu
          </p>
          <div className="skeleton h-32 mb-6" />
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="skeleton h-36 mb-3" />
          ))}
        </div>
      </main>
    );
  }

  if (status === 'error') {
    return (
      <main className="page-container">
        <LoadError what="this menu" onRetry={retry} />
      </main>
    );
  }

  return (
    <Menu key={id} restaurant={data.restaurant} sections={data.sections} />
  );
};

const Menu = ({ restaurant, sections }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartRestaurantName = useSelector((state) => state.cart.restaurantName);
  const [query, setQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [openSections, setOpenSections] = useState({ 0: true });

  const visibleSections = useMemo(
    () => filterSections(sections, { query, vegOnly, inStockOnly }),
    [sections, query, vegOnly, inStockOnly],
  );
  const quantities = useMemo(
    () => new Map(cartItems.map((item) => [item.id, item.quantity])),
    [cartItems],
  );
  // A search should show its matches without needing sections opened by hand.
  const isOpen = (key) => Boolean(query.trim()) || Boolean(openSections[key]);
  const allOpen = visibleSections.every((section) => isOpen(section.key));

  const toggleSection = (key) =>
    setOpenSections((current) => ({ ...current, [key]: !current[key] }));

  const toggleAll = () =>
    setOpenSections(
      allOpen
        ? {}
        : Object.fromEntries(sections.map((_, index) => [index, true])),
    );

  const handleAdd = (item) => {
    const fromElsewhere =
      cartItems.length > 0 &&
      cartRestaurantName &&
      cartRestaurantName !== restaurant.name;
    if (fromElsewhere) {
      const replace = window.confirm(
        `Your cart has items from ${cartRestaurantName}. Clear it and start a new order from ${restaurant.name}?`,
      );
      if (!replace) return;
      dispatch(clearCart());
    }
    dispatch(setRestaurantName(restaurant.name));
    dispatch(
      addItem({
        id: item.id,
        name: item.name,
        price: item.price,
        defaultPrice: item.defaultPrice,
      }),
    );
  };

  const facts = [
    restaurant.rating && `★ ${restaurant.rating}`,
    restaurant.ratingCount,
    restaurant.costForTwo,
  ].filter(Boolean);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main>
      <header className="restaurant-header">
        <div className="shell">
          <Link to="/" className="back-link">
            ← All restaurants
          </Link>
          <h1 className="restaurant-title">{restaurant.name}</h1>
          {facts.length > 0 && (
            <p className="mt-5 text-xl font-bold">{facts.join(' · ')}</p>
          )}
          {restaurant.cuisines.length > 0 && (
            <p className="restaurant-info">{restaurant.cuisines.join(', ')}</p>
          )}
          <p className="restaurant-info">
            {restaurant.address || restaurant.area}
          </p>
        </div>
      </header>

      <div className="page-container pb-32">
        {sections.length === 0 ? (
          <div className="message">
            <h2 className="message-title">No menu right now</h2>
            <p className="message-text">
              This restaurant is not taking orders at the moment.
            </p>
          </div>
        ) : (
          <div className="menu-layout">
            <div className="menu-filters">
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={closeKeyboardOnEnter}
                enterKeyHint="search"
                placeholder="Search this menu"
                aria-label="Search this menu"
                className="input-field sm:flex-1 lg:flex-none"
              />
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={vegOnly}
                  onChange={(event) => setVegOnly(event.target.checked)}
                />
                Veg only
              </label>
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(event) => setInStockOnly(event.target.checked)}
                />
                Hide sold out
              </label>
              {!query.trim() && visibleSections.length > 1 && (
                <button
                  type="button"
                  className="text-button"
                  onClick={toggleAll}
                >
                  {allOpen ? 'Collapse all' : 'Expand all'}
                </button>
              )}
            </div>

            <div className="min-w-0">
              {visibleSections.length === 0 && (
                <div className="message" role="status">
                  <h2 className="message-title">No matching dishes</h2>
                  <p className="message-text">
                    Try another search or turn off a filter.
                  </p>
                </div>
              )}

              {visibleSections.map((section) => (
                <section key={section.key} className="menu-section">
                  <h2>
                    <button
                      type="button"
                      className="section-header"
                      aria-expanded={isOpen(section.key)}
                      aria-controls={`section-${section.key}`}
                      onClick={() => toggleSection(section.key)}
                    >
                      <span>
                        {section.title}{' '}
                        <span className="font-normal text-soft">
                          ({countItems(section)})
                        </span>
                      </span>
                      <FontAwesomeIcon
                        icon={faChevronDown}
                        className={`section-chevron ${isOpen(section.key) ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </h2>
                  {isOpen(section.key) && (
                    <div id={`section-${section.key}`}>
                      {section.groups.map((group, index) => (
                        <React.Fragment key={index}>
                          {group.title && (
                            <h3 className="menu-group-title">{group.title}</h3>
                          )}
                          <ul>
                            {group.items.map((item) => (
                              <MenuItem
                                key={item.id}
                                item={item}
                                quantity={quantities.get(item.id) || 0}
                                onAdd={handleAdd}
                                onIncrease={(itemId) =>
                                  dispatch(incrementQuantity(itemId))
                                }
                                onDecrease={(itemId) =>
                                  dispatch(decrementQuantity(itemId))
                                }
                              />
                            ))}
                          </ul>
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
      {cartCount > 0 && (
        <Link to="/cart" className="cart-bar">
          <span>
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
          </span>
          <span>View cart →</span>
        </Link>
      )}
    </main>
  );
};

export default RestaurantDetails;
