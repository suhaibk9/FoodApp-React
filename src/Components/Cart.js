import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import QuantityControl from './QuantityControl';
import {
  removeItem,
  incrementQuantity,
  decrementQuantity,
} from '../utils/cartSlice';
import { formatRupees, getCartTotalPaise, getPricePaise } from '../utils/money';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalQuantity, restaurantName } = useSelector(
    (state) => state.cart,
  );

  if (items.length === 0) {
    return (
      <main className="page-container">
        <div className="content-card">
          <h1 className="page-title">Your cart is empty</h1>
          <p className="message-text">Pick a restaurant to start an order.</p>
          <Link to="/" className="btn-primary mt-7">
            Browse restaurants
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="order-page">
        <h1 className="page-title">Your Cart</h1>
        {restaurantName && (
          <p className="message-text">From {restaurantName}</p>
        )}
        <ul className="order-main mt-4">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <div className="min-w-0 flex-1 basis-48">
                <h2 className="cart-item-name">{item.name}</h2>
                <p className="cart-item-price">
                  {formatRupees(getPricePaise(item))}
                </p>
              </div>
              <QuantityControl
                name={item.name}
                quantity={item.quantity}
                onDecrease={() => dispatch(decrementQuantity(item.id))}
                onIncrease={() => dispatch(incrementQuantity(item.id))}
              />
              <button
                type="button"
                onClick={() => dispatch(removeItem(item.id))}
                className="text-button"
                aria-label={`Remove all ${item.name}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <div className="order-aside">
          <div className="order-summary">
            <p className="text-soft">Total Items: {totalQuantity}</p>
            <p className="order-total">
              Total: {formatRupees(getCartTotalPaise(items))}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="btn-primary mt-6 w-full"
          >
            Checkout
          </button>
        </div>
      </div>
    </main>
  );
};

export default Cart;
