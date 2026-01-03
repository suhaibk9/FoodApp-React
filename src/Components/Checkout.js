import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart, setOrderSummary } from '../utils/cartSlice';
import { useNavigate } from 'react-router-dom';
import { Payment_URL } from '../utils/constants';

const Checkout = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const cartRestaurantName = useSelector((state) => state.cart.restaurantName);
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [address, setAddress] = useState('');
  const [delivery, setDelivery] = useState(30);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const getTotal = () => {
    return cartItems
      .reduce((total, item) => {
        const price = item.price ? item.price : item.defaultPrice;
        return total + (price / 100) * item.quantity;
      }, 0)
      .toFixed(2);
  };

  const totalCost = (parseFloat(getTotal()) + delivery).toFixed(2);

  const handlePlaceOrder = async () => {
    if (!name || !number || !address) {
      alert(
        'We need your Name, Phone Number, and Address for delivery. Please fill in the details.'
      );
      return;
    }
    const proceed = window.confirm(
      `For testing purposes, please use the following card details:\n
    Card Number: 4242 4242 4242 4242\n
    Expiry: 12/34\n
    CVV: 567\n
    Feel free to use any random POST CODE, EMAIL and NAME; there's no need to use your real ones. Click OK to proceed with the payment.`
    );

    // Only proceed if the user confirms
    if (!proceed) {
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(true);
    const totalAmountInPaise = parseFloat(totalCost) * 100;
    const summary = {
      restaurantName: cartRestaurantName,
      items: cartItems,
      totalQuantity: totalQuantity,
      deliveryCost: delivery,
      totalCost: totalCost,
    };
    dispatch(setOrderSummary(summary));
    localStorage.setItem('orderSummary', JSON.stringify(summary));

    try {
      const response = await fetch(Payment_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          totalAmount: totalAmountInPaise,
        }),
      });
      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (err) {
      console.error('Error while creating checkout session', err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container flex items-center justify-center">
      <div className="content-card">
        <h1 className="page-title">Checkout</h1>
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p className="empty-cart-text">Your cart is empty</p>
          </div>
        ) : (
          <div>
            <ul className="list-none p-0">
              {cartItems.map((item) => (
                <li
                  key={item.id}
                  className="cart-item"
                >
                  <div className="cart-item-info">
                    <h2 className="cart-item-name">{item.name}</h2>
                    <p className="cart-item-price">
                      ₹
                      {(
                        (item.price ? item.price : item.defaultPrice) / 100
                      ).toFixed(2)}
                    </p>
                    <p className="text-sm sm:text-base">Quantity: {item.quantity}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 sm:mt-5">
              <div className="form-group">
                <label className="form-label">Name:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    const input = e.target.value;
                    if (/^[a-zA-Z\s]*$/.test(input)) {
                      setName(input);
                    }
                  }}
                  className="form-input"
                  disabled={isSubmitting}
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number:</label>
                <input
                  type="text"
                  value={number}
                  onChange={(e) => {
                    const input = e.target.value;
                    if (/^\d*$/.test(input)) {
                      setNumber(input);
                    }
                  }}
                  className="form-input"
                  disabled={isSubmitting}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Address:</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="form-input min-h-[100px]"
                  disabled={isSubmitting}
                  placeholder="Enter your delivery address"
                />
              </div>

              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    value={30}
                    checked={delivery === 30}
                    onChange={(e) => setDelivery(Number(e.target.value))}
                    className="w-5 h-5"
                    disabled={isSubmitting}
                  />
                  <span className="text-sm sm:text-base">Standard Delivery (₹30)</span>
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    value={50}
                    checked={delivery === 50}
                    onChange={(e) => setDelivery(Number(e.target.value))}
                    className="w-5 h-5"
                    disabled={isSubmitting}
                  />
                  <span className="text-sm sm:text-base">Express Delivery (₹50)</span>
                </label>
              </div>
            </div>
            <div className="order-summary">
              <h2 className="order-summary-row">Item Total: ₹{getTotal()}</h2>
              <h2 className="order-summary-row">Delivery: ₹{delivery}</h2>
              <h2 className="order-summary-row font-bold">Total: ₹{totalCost}</h2>
            </div>
            <button
              onClick={handlePlaceOrder}
              className={`checkout-btn ${isSubmitting ? 'bg-gray-400' : 'bg-orange-500 hover:bg-orange-600'
                }`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
