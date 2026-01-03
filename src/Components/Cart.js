import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  removeItem,
  incrementQuantity,
  decrementQuantity,
} from '../utils/cartSlice';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const navigate = useNavigate();

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = (id) => {
    dispatch(decrementQuantity(id));
  };

  const getTotal = () => {
    return cartItems
      .reduce((total, item) => {
        const price = item.price ? item.price : item.defaultPrice;
        return total + (price / 100) * item.quantity;
      }, 0)
      .toFixed(2);
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="page-container flex items-center justify-center">
      <div className="content-card">
        <h1 className="page-title">Your Cart</h1>
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p className="empty-cart-text">Your cart is empty</p>
            <p className="empty-cart-subtext">Add some delicious items to get started!</p>
          </div>
        ) : (
          <ul className="list-none p-0">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h2 className="cart-item-name">{item.name}</h2>
                  <p className="cart-item-price">
                    ₹
                    {(
                      (item.price ? item.price : item.defaultPrice) / 100
                    ).toFixed(2)}
                  </p>
                  <div className="quantity-controls">
                    <button
                      onClick={() => handleDecrement(item.id)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="px-2 text-base sm:text-lg">{item.quantity}</span>
                    <button
                      onClick={() => handleIncrement(item.id)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="btn-primary bg-red-500 hover:bg-red-600 w-full sm:w-auto mt-2 sm:mt-0"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        {cartItems.length > 0 && (
          <div className="order-summary">
            <h2 className="order-summary-row">Total: ₹{getTotal()}</h2>
            <button
              onClick={handleCheckout}
              className="checkout-btn bg-green-500 hover:bg-green-600"
            >
              Checkout
            </button>
          </div>
        )}
        {totalQuantity > 0 ? (
          <div className="text-center mt-4 sm:mt-5">
            <h2 className="text-base sm:text-lg">Total Items: {totalQuantity}</h2>
          </div>
        ) : (
          <div className="text-center mt-4 sm:mt-5">
            <h2 className="text-base sm:text-lg">No Items in Cart</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
