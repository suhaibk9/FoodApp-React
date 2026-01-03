import React from 'react';
import { useRouteError } from 'react-router-dom';

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="page-container flex flex-col justify-center items-center">
      <div className="content-card text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl text-red-700 mb-4">Oops!</h1>
        <h2 className="text-xl sm:text-2xl text-red-700 mb-3">Something went wrong</h2>
        <p className="text-base md:text-lg text-gray-800 mb-5">
          We encountered an unexpected error. Please try again later.
        </p>
        {error && (
          <div className="bg-red-50 p-4 md:p-5 rounded-lg text-left mb-5">
            <h3 className="text-lg md:text-xl text-red-700 mb-2 font-semibold">Error Details:</h3>
            <p className="text-sm md:text-base text-gray-800">
              {error.statusText || error.message}
            </p>
          </div>
        )}
        <a
          href="/"
          className="btn-primary inline-block"
        >
          Go to Homepage
        </a>
      </div>
    </div>
  );
};

export default ErrorPage;
