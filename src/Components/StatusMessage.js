import React from 'react';

// Shown while the free-tier server starts up, which can take up to a minute.
export const SlowNotice = () => (
  <p role="status" className="notice">
    The demo server sleeps when nobody is using it. It is starting now, which
    can take up to a minute.
  </p>
);

export const LoadError = ({ what, onRetry }) => (
  <div role="alert" className="message">
    <h2 className="message-title">Could not load {what}</h2>
    <p className="message-text">
      The server did not respond properly. It may still be starting up.
    </p>
    <button type="button" onClick={onRetry} className="btn-primary mt-5">
      Try again
    </button>
  </div>
);
