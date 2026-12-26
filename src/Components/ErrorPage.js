import React from 'react';
import { useRouteError } from 'react-router-dom';

const ErrorPage = () => {
  const error = useRouteError();
  const notFound = error?.status === 404;

  return (
    <main className="page-container">
      <div className="content-card text-center">
        <h1 className="page-title">
          {notFound ? 'Page not found' : 'Something went wrong'}
        </h1>
        <p className="message-text">
          {notFound
            ? 'There is nothing at this address.'
            : 'The page hit an unexpected error. Reloading may fix it.'}
        </p>
        <a href="/" className="btn-primary mt-5">
          Go to Homepage
        </a>
      </div>
    </main>
  );
};

export default ErrorPage;
