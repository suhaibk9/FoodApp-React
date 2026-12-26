import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const PaymentFailed = () => {
  useEffect(() => {
    localStorage.removeItem('orderSummary');
  }, []);

  return (
    <main className="page-container">
      <div className="content-card text-center">
        <h1 className="page-title">Payment failed</h1>
        <p className="message-text">
          Your payment did not go through. Your cart is still here.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/checkout" className="btn-primary">
            Try Again
          </Link>
          <Link to="/" className="btn-secondary">
            Go to Home
          </Link>
        </div>
      </div>
    </main>
  );
};

export default PaymentFailed;
