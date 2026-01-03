import React from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentFailed = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container flex items-center justify-center">
      <div className="content-card text-center">
        <div className="text-5xl sm:text-6xl mb-4">😔</div>
        <h1 className="text-red-500 text-2xl sm:text-3xl md:text-4xl font-bold mb-5">
          Payment Failed
        </h1>
        <p className="text-base md:text-lg mb-6 text-gray-600">
          Unfortunately, your payment could not be processed. Please try again.
        </p>
        <div className="space-y-3">
          <button
            onClick={() => navigate('/checkout')}
            className="btn-primary w-full sm:w-auto"
          >
            Try Again
          </button>
          <button
            onClick={() => navigate('/')}
            className="btn-secondary bg-gray-200 text-gray-700 hover:bg-gray-300 w-full sm:w-auto block sm:inline-block ml-0 sm:ml-3"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailed;
