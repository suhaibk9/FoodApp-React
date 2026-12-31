import React, { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { setOrderSummary } from '../utils/cartSlice';
import { Payment_URL } from '../utils/constants';
import { formatRupees, getCartTotalPaise, getPricePaise } from '../utils/money';

const DELIVERY_OPTIONS = [
  { rupees: 30, label: 'Standard Delivery (₹30)' },
  { rupees: 50, label: 'Express Delivery (₹50)' },
];

const FIELDS = [
  { id: 'name', label: 'Name', autoComplete: 'name' },
  { id: 'number', label: 'Phone number', autoComplete: 'tel', type: 'tel' },
  {
    id: 'address',
    label: 'Delivery address',
    autoComplete: 'street-address',
    multiline: true,
  },
];

export const validate = ({ name, number, address }) => {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter a name for the order.';
  const digits = number.replace(/\D/g, '').length;
  if (!/^[\d\s()+-]*$/.test(number) || digits < 7 || digits > 15) {
    errors.number = 'Enter a phone number with 7 to 15 digits.';
  }
  if (!address.trim()) errors.address = 'Enter a delivery address.';
  return errors;
};

const Checkout = () => {
  const { items, totalQuantity, restaurantName } = useSelector(
    (state) => state.cart,
  );
  const dispatch = useDispatch();
  const formRef = useRef(null);
  const [values, setValues] = useState({ name: '', number: '', address: '' });
  const [errors, setErrors] = useState({});
  const [delivery, setDelivery] = useState(30);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentError, setPaymentError] = useState(false);

  // Coming back from Stripe with the browser's back button can restore this page
  // exactly as it was left, with the button still disabled.
  useEffect(() => {
    const handlePageShow = (event) => event.persisted && setIsSubmitting(false);
    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  const itemTotalPaise = getCartTotalPaise(items);
  const totalPaise = itemTotalPaise + delivery * 100;

  const handleChange = ({ target }) => {
    setValues((current) => ({ ...current, [target.name]: target.value }));
    setErrors((current) => ({ ...current, [target.name]: undefined }));
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    setPaymentError(false);
    setIsSubmitting(true);
    try {
      const response = await fetch(Payment_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ totalAmount: Math.round(totalPaise) }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { url } = await response.json();
      if (!url) throw new Error('No payment page in the response');

      const summary = {
        restaurantName,
        items,
        totalQuantity,
        deliveryCost: delivery,
        totalCost: (totalPaise / 100).toFixed(2),
      };
      dispatch(setOrderSummary(summary));
      localStorage.setItem('orderSummary', JSON.stringify(summary));
      window.location.href = url;
    } catch (error) {
      console.error('Could not start the payment', error);
      setPaymentError(true);
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="page-container">
        <div className="content-card">
          <h1 className="page-title">Your cart is empty</h1>
          <p className="message-text">Add something before checking out.</p>
          <Link to="/" className="btn-primary mt-7">
            Browse restaurants
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container">
      <form
        ref={formRef}
        className="order-page"
        onSubmit={handlePlaceOrder}
        noValidate
      >
        <h1 className="page-title">Checkout</h1>
        <ul className="order-aside mt-4">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <span className="min-w-0 flex-1">
                {item.name}{' '}
                <span className="whitespace-nowrap text-soft">
                  × {item.quantity}
                </span>
              </span>
              <span>{formatRupees(getPricePaise(item) * item.quantity)}</span>
            </li>
          ))}
        </ul>

        <fieldset disabled={isSubmitting} className="order-main mt-8">
          {FIELDS.map(({ id, label, multiline, type = 'text', ...rest }) => {
            const Field = multiline ? 'textarea' : 'input';
            return (
              <div key={id} className="mb-4">
                <label htmlFor={id} className="form-label">
                  {label}
                </label>
                <Field
                  {...rest}
                  {...(multiline ? { rows: 3 } : { type })}
                  id={id}
                  name={id}
                  value={values[id]}
                  onChange={handleChange}
                  className="input-field"
                  aria-invalid={Boolean(errors[id])}
                  aria-describedby={errors[id] ? `${id}-error` : undefined}
                />
                {errors[id] && (
                  <p id={`${id}-error`} className="form-error">
                    {errors[id]}
                  </p>
                )}
              </div>
            );
          })}
          <fieldset>
            <legend className="form-label">Delivery</legend>
            {DELIVERY_OPTIONS.map(({ rupees, label }) => (
              <label key={rupees} className="filter-checkbox">
                <input
                  type="radio"
                  name="delivery"
                  checked={delivery === rupees}
                  onChange={() => setDelivery(rupees)}
                />
                {label}
              </label>
            ))}
          </fieldset>
        </fieldset>

        <div className="order-aside">
          <div className="order-summary">
            <p>Item Total: {formatRupees(itemTotalPaise)}</p>
            <p>Delivery: {formatRupees(delivery * 100)}</p>
            <p className="order-total">Total: {formatRupees(totalPaise)}</p>
          </div>

          <div className="notice mt-8">
            <p className="font-semibold">
              This is a demo, so use the test card
            </p>
            <p>
              4242 4242 4242 4242, expiry 12/34, CVC 567. The name, email and
              postcode can be made up.
            </p>
          </div>

          {paymentError && (
            <p role="alert" className="form-error mt-4">
              The payment page could not be opened. Your cart is safe, so please
              try again.
            </p>
          )}
          <button
            type="submit"
            className="btn-primary mt-6 w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Opening payment page…' : 'Place Order'}
          </button>
        </div>
      </form>
    </main>
  );
};

export default Checkout;
