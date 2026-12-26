import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import Confetti from 'react-confetti';
import useWindowSize from 'react-use/lib/useWindowSize';
import { clearCart } from '../utils/cartSlice';

const readOrder = (storage, key) => {
  try {
    const order = JSON.parse(storage.getItem(key));
    return Array.isArray(order?.items) ? order : null;
  } catch {
    return null;
  }
};

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const Success = () => {
  const dispatch = useDispatch();
  const { width, height } = useWindowSize();
  // A new order is read once from localStorage. sessionStorage keeps it on
  // screen if the page is refreshed.
  const [newOrder] = useState(() => readOrder(localStorage, 'orderSummary'));
  const [order] = useState(
    () => newOrder || readOrder(sessionStorage, 'lastOrder')
  );
  const [showConfetti, setShowConfetti] = useState(
    () => Boolean(newOrder) && !prefersReducedMotion()
  );

  useEffect(() => {
    if (!newOrder) return undefined;
    sessionStorage.setItem('lastOrder', JSON.stringify(newOrder));
    localStorage.removeItem('orderSummary');
    dispatch(clearCart());
    const timer = setTimeout(() => setShowConfetti(false), 6000);
    return () => clearTimeout(timer);
  }, [newOrder, dispatch]);

  if (!order) {
    return (
      <main className="page-container">
        <div className="content-card text-center">
          <h1 className="page-title">No order found</h1>
          <p className="message-text">Place an order to see it here.</p>
          <Link to="/" className="btn-primary mt-5">
            Browse restaurants
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container">
      {showConfetti && (
        <Confetti width={width} height={height} recycle={false} />
      )}
      <div className="content-card">
        <h1 className="page-title">Thank you!</h1>
        <p className="message-text">
          Your order from{' '}
          <span className="font-semibold text-stone-900">
            {order.restaurantName}
          </span>{' '}
          has been placed.
        </p>
        <h2 className="mt-6 text-lg font-bold">Order summary</h2>
        <ul>
          {order.items.map((item) => (
            <li key={item.id} className="cart-item">
              <span className="min-w-0 flex-1">{item.name}</span>
              <span className="text-stone-600">× {item.quantity}</span>
            </li>
          ))}
        </ul>
        <div className="order-summary">
          <p>Total Items: {order.totalQuantity}</p>
          <p>Delivery: ₹{order.deliveryCost}</p>
          <p className="order-total">Total: ₹{order.totalCost}</p>
        </div>
        <p className="notice mt-6">
          This is a demo store, so no food is on its way.
        </p>
        <Link to="/" className="btn-primary mt-4 w-full">
          Order more food
        </Link>
      </div>
    </main>
  );
};

export default Success;
