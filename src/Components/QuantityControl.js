import React from 'react';

const QuantityControl = ({ name, quantity, onDecrease, onIncrease }) => (
  <div className="quantity-controls">
    <button
      type="button"
      className="quantity-btn"
      onClick={onDecrease}
      aria-label={quantity === 1 ? `Remove ${name}` : `One less ${name}`}
    >
      -
    </button>
    <span className="quantity-value" aria-live="polite">
      {quantity}
    </span>
    <button
      type="button"
      className="quantity-btn"
      onClick={onIncrease}
      aria-label={`One more ${name}`}
    >
      +
    </button>
  </div>
);

export default QuantityControl;
