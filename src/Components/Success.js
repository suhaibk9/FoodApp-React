import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import useWindowSize from 'react-use/lib/useWindowSize';
import { clearCart, setOrderSummary } from '../utils/cartSlice';

const Success = () => {
  const orderSummary = useSelector((state) => state.cart.orderSummary);
  const navigate = useNavigate();
  const { width, height } = useWindowSize();
  const [isConfettiRunning, setIsConfettiRunning] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const savedSummary = localStorage.getItem('orderSummary');
    if (!orderSummary && savedSummary) {
      dispatch(setOrderSummary(JSON.parse(savedSummary)));
    }
    dispatch(clearCart());
    setTimeout(() => {
      localStorage.removeItem('orderSummary');
    }, 1000);
    setIsLoading(false);

    const timer = setTimeout(() => {
      setIsConfettiRunning(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, [orderSummary, dispatch]);

  if (isLoading) {
    return (
      <div className="page-container flex items-center justify-center">
        <div className="content-card text-center">
          <div className="animate-pulse">
            <h1 className="page-title">Loading...</h1>
            <p className="text-base md:text-lg text-gray-600">
              Retrieving your order summary. Please wait...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!orderSummary) {
    return (
      <div className="page-container flex items-center justify-center">
        <div className="content-card text-center">
          <h1 className="text-red-500 text-2xl sm:text-3xl md:text-4xl font-bold mb-5">Oops!</h1>
          <p className="text-base md:text-lg mb-4 text-gray-600">
            No order summary found. Please place an order first.
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container flex items-center justify-center">
      {isConfettiRunning && <Confetti width={width} height={height} />}
      <div className="content-card text-center">
        <div className="text-5xl sm:text-6xl mb-4">🎉</div>
        <h1 className="page-title">Thank You!</h1>
        <p className="text-base md:text-lg mb-4 text-gray-600">
          Your order from{' '}
          <span className="font-semibold text-gray-800">{orderSummary.restaurantName}</span>{' '}
          has been placed successfully.
        </p>

        <div className="bg-gray-50 rounded-lg p-4 mb-4 text-left">
          <p className="font-bold text-lg md:text-xl mb-3 text-gray-800">Order Summary</p>
          <ul className="list-none p-0 text-sm md:text-base space-y-2">
            {orderSummary.items.map((item) => (
              <li key={item.id} className="flex justify-between py-1 border-b border-gray-200 last:border-0">
                <span>{item.name}</span>
                <span className="text-gray-600">× {item.quantity}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-left text-sm md:text-base space-y-2 mb-5 bg-green-50 p-4 rounded-lg">
          <div className="flex justify-between">
            <span>Total Items:</span>
            <span className="font-semibold">{orderSummary.totalQuantity}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery:</span>
            <span>₹{orderSummary.deliveryCost}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-2 border-t border-green-200">
            <span>Total:</span>
            <span className="text-green-600">₹{orderSummary.totalCost}</span>
          </div>
        </div>

        <p className="text-base md:text-lg mb-4 text-gray-600">
          🚴 Your order will be delivered in <span className="font-semibold">30 minutes</span>.
        </p>

        <button
          onClick={() => navigate('/')}
          className="btn-primary w-full sm:w-auto"
        >
          Order More Food
        </button>
      </div>
    </div>
  );
};

export default Success;
