import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Collapsible from 'react-collapsible';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { CDN_URL } from '../utils/constants';
import ShimmerCard from './Shimmer';
import useResturantMenu from '../utils/useResturantMenu';
import { useDispatch, useSelector } from 'react-redux';

import {
  addItem,
  removeItem,
  clearCart,
  setRestaurantName,
  increaseQuantity,
  decreaseQuantity,
} from '../utils/cartSlice';

const RestaurantDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartRestaurantName = useSelector((state) => state.cart.restaurantName);
  const [excludeOutOfStock, setExcludeOutOfStock] = useState(false);
  const [expandedSections, setExpandedSections] = useState({});

  const {
    loading,
    error,
    restaurantName,
    filteredMenu,
    setFilteredMenu,
    fullMenuData,
    resturantDetails,
  } = useResturantMenu(id);

  useEffect(() => {
    applyFilters(excludeOutOfStock);
  }, [fullMenuData, excludeOutOfStock]);

  const handleExcludeOutOfStock = (event) => {
    const exclude = event.target.checked;
    setExcludeOutOfStock(exclude);
    applyFilters(exclude);
  };

  const applyFilters = (excludeOutOfStock) => {
    const updatedMenu = fullMenuData
      .map((section) => {
        if (Array.isArray(section.data) && section.data[0]?.itemCards) {
          const nestedData = section.data
            .map((nestedSection) => ({
              ...nestedSection,
              itemCards: nestedSection.itemCards?.filter((item) =>
                excludeOutOfStock ? !isNaN(item.card.info.price) : true
              ),
            }))
            .filter((nestedSection) => nestedSection.itemCards?.length > 0);

          return {
            ...section,
            data: nestedData,
          };
        } else {
          const filteredData = section.data?.filter((item) =>
            excludeOutOfStock ? !isNaN(item.card.info.price) : true
          );

          return {
            ...section,
            data: filteredData,
          };
        }
      })
      .filter((section) => section.data?.length > 0);

    setFilteredMenu(updatedMenu);
  };

  const handleExpandAll = () => {
    const newExpandedSections = {};
    filteredMenu.forEach((section, index) => {
      newExpandedSections[index] = true;
      if (Array.isArray(section.data) && section.data[0]?.itemCards) {
        section.data.forEach((nestedSection, nestedIndex) => {
          newExpandedSections[`${index}-${nestedIndex}`] = true;
        });
      }
    });
    setExpandedSections(newExpandedSections);
  };

  const handleCollapseAll = () => {
    setExpandedSections({});
  };

  const handleToggle = (index, nestedIndex = null) => {
    const key = nestedIndex === null ? index : `${index}-${nestedIndex}`;
    setExpandedSections((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  const handleAddItem = (item) => {
    if (
      cartItems.length > 0 &&
      cartRestaurantName &&
      cartRestaurantName !== restaurantName
    ) {
      if (
        window.confirm(
          `You are adding items from ${restaurantName}. Do you want to clear your previous cart from ${cartRestaurantName}?`
        )
      ) {
        dispatch(clearCart());
        dispatch(setRestaurantName(restaurantName));
        dispatch(addItem(item));
      }
    } else {
      dispatch(setRestaurantName(restaurantName));
      dispatch(addItem(item));
    }
  };

  const handleIncreaseQuantity = (itemId) => {
    dispatch(increaseQuantity(itemId));
  };

  const handleDecreaseQuantity = (itemId) => {
    dispatch(decreaseQuantity(itemId));
  };

  const isItemInCart = (itemId) => {
    return cartItems.find((item) => item.id === itemId);
  };

  if (loading) {
    return (
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 p-3 sm:p-5">
        {Array.from({ length: 8 }).map((_, index) => (
          <ShimmerCard key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return <h1 className="text-center text-red-500 p-4 text-lg sm:text-xl">Error: {error.message}</h1>;
  }

  if (fullMenuData.length === 0) {
    return (
      <div className="page-container">
        <div className="content-card">
          <h1 className="page-title">{restaurantName}</h1>
          <h2 className="text-center text-base sm:text-lg">
            Sorry, Restaurant is closed. Please come again tomorrow.
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="restaurant-header">
        <h1 className="restaurant-title">{resturantDetails.name}</h1>
        <p className="restaurant-info">{resturantDetails.address}</p>
        <p className="restaurant-info">{resturantDetails.area}</p>
      </div>

      <div className="filter-controls">
        <label className="filter-checkbox">
          <input
            type="checkbox"
            id="excludeOutOfStock"
            checked={excludeOutOfStock}
            onChange={handleExcludeOutOfStock}
            className="w-5 h-5"
          />
          <span className="text-sm sm:text-base">Exclude Out Of Stock Items</span>
        </label>
        <div className="filter-buttons">
          <button
            className="filter-btn bg-green-500 hover:bg-green-600"
            onClick={handleExpandAll}
          >
            Expand All
          </button>
          <button
            className="filter-btn bg-red-500 hover:bg-red-600"
            onClick={handleCollapseAll}
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:gap-5">
        {filteredMenu.map((section, index) => (
          <React.Fragment key={index}>
            {Array.isArray(section.data) && section.data[0]?.itemCards ? (
              <>
                <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4">{section.title}</h2>
                {section.data.map(
                  (nestedSection, nestedIndex) =>
                    nestedSection.itemCards?.length > 0 && (
                      <Collapsible
                        key={nestedIndex}
                        trigger={
                          <div
                            className="section-header"
                            onClick={() => handleToggle(index, nestedIndex)}
                          >
                            <h3 className="text-lg sm:text-xl font-medium mb-1 sm:mb-2">
                              {nestedSection.title}
                            </h3>
                            <FontAwesomeIcon
                              icon={
                                expandedSections[`${index}-${nestedIndex}`]
                                  ? faChevronUp
                                  : faChevronDown
                              }
                            />
                          </div>
                        }
                        open={expandedSections[`${index}-${nestedIndex}`]}
                      >
                        <div className="flex flex-col">
                          {nestedSection.itemCards.map((item, itemIndex) => (
                            <div key={itemIndex} className="menu-item-card">
                              <img
                                src={`${CDN_URL}${item?.card?.info?.imageId
                                    ? item.card.info.imageId
                                    : '5d34a0bfc7d64844b2ff27367833b494'
                                  }`}
                                alt={item.card.info.name}
                                className="menu-item-image"
                              />
                              <div className="menu-item-content">
                                <h2 className="menu-item-title">
                                  {item.card.info.name}
                                </h2>
                                <p className="menu-item-category">
                                  {item.card.info.category}
                                </p>
                                <p className="menu-item-description">
                                  {item.card.info.description}
                                </p>
                                <p className="menu-item-price">
                                  Price:{' '}
                                  {item?.card?.info?.defaultPrice
                                    ? `₹${item.card.info.defaultPrice / 100}`
                                    : `₹${item.card.info.price / 100}`}
                                </p>
                                {isItemInCart(item.card.info.id) ? (
                                  <div className="quantity-controls">
                                    <button
                                      className="quantity-btn"
                                      onClick={() =>
                                        handleDecreaseQuantity(
                                          item.card.info.id
                                        )
                                      }
                                    >
                                      -
                                    </button>
                                    <span className="px-2 text-base sm:text-lg">
                                      {isItemInCart(item.card.info.id).quantity}
                                    </span>
                                    <button
                                      className="quantity-btn"
                                      onClick={() =>
                                        handleIncreaseQuantity(
                                          item.card.info.id
                                        )
                                      }
                                    >
                                      +
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    className="btn-primary mt-2 w-full sm:w-auto"
                                    onClick={() =>
                                      handleAddItem(item.card.info)
                                    }
                                  >
                                    Add To Cart
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </Collapsible>
                    )
                )}
              </>
            ) : (
              section.data?.length > 0 && (
                <Collapsible
                  trigger={
                    <div
                      className="section-header"
                      onClick={() => handleToggle(index)}
                    >
                      <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4">
                        {section.title}
                      </h2>
                      <FontAwesomeIcon
                        icon={
                          expandedSections[index] ? faChevronUp : faChevronDown
                        }
                      />
                    </div>
                  }
                  open={expandedSections[index]}
                >
                  <div className="flex flex-col">
                    {section.data.map((item, itemIndex) => (
                      <div key={itemIndex} className="menu-item-card">
                        <img
                          src={`${CDN_URL}${item?.card?.info?.imageId
                              ? item.card.info.imageId
                              : '5d34a0bfc7d64844b2ff27367833b494'
                            }`}
                          alt={item.card.info.name}
                          className="menu-item-image"
                        />
                        <div className="menu-item-content">
                          <h2 className="menu-item-title">
                            {item.card.info.name}
                          </h2>
                          <p className="menu-item-category">
                            {item.card.info.category}
                          </p>
                          <p className="menu-item-description">
                            {item.card.info.description}
                          </p>
                          <p className="menu-item-price">
                            Price:{' '}
                            {item?.card?.info?.defaultPrice
                              ? `₹${item.card.info.defaultPrice / 100}`
                              : `₹${item.card.info.price / 100}`}
                          </p>
                          {isItemInCart(item.card.info.id) ? (
                            <div className="quantity-controls">
                              <button
                                className="quantity-btn"
                                onClick={() =>
                                  handleDecreaseQuantity(item.card.info.id)
                                }
                              >
                                -
                              </button>
                              <span className="px-2 text-base sm:text-lg">
                                {isItemInCart(item.card.info.id).quantity}
                              </span>
                              <button
                                className="quantity-btn"
                                onClick={() =>
                                  handleIncreaseQuantity(item.card.info.id)
                                }
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button
                              className="btn-primary mt-2 w-full sm:w-auto"
                              onClick={() => handleAddItem(item.card.info)}
                            >
                              Add To Cart
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </Collapsible>
              )
            )}
            {index < filteredMenu.length - 1 &&
              filteredMenu[index + 1].data?.length > 0 && (
                <hr className="my-4 sm:my-5 border-t border-gray-300" />
              )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default RestaurantDetails;
