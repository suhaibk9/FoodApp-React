import React from 'react';
import { CDN_URL } from '../utils/constants';
import { formatRupees, getPricePaise } from '../utils/money';
import { isInStock } from '../utils/parseMenu';
import QuantityControl from './QuantityControl';

const MenuItem = ({ item, quantity, onAdd, onIncrease, onDecrease }) => {
  const available = isInStock(item);

  return (
    <li className="menu-item" data-testid="menu-item">
      <div className="min-w-0 flex-1">
        <p className={item.isVeg ? 'diet diet-veg' : 'diet diet-nonveg'}>
          {item.isVeg ? 'Veg' : 'Non-veg'}
        </p>
        <h4 className="menu-item-title">{item.name}</h4>
        <p className="menu-item-price">{formatRupees(getPricePaise(item))}</p>
        {item.description && (
          <p className="menu-item-description">{item.description}</p>
        )}
      </div>
      <div className="menu-item-side">
        {item.imageId && (
          <img
            src={`${CDN_URL}${item.imageId}`}
            alt=""
            loading="lazy"
            className={`menu-item-image ${available ? '' : 'grayscale opacity-60'}`}
          />
        )}
        {quantity > 0 ? (
          <QuantityControl
            name={item.name}
            quantity={quantity}
            onDecrease={() => onDecrease(item.id)}
            onIncrease={() => onIncrease(item.id)}
          />
        ) : (
          <button
            type="button"
            className="btn-add"
            onClick={() => onAdd(item)}
            disabled={!available}
            aria-label={available ? `Add ${item.name} to cart` : undefined}
          >
            {available ? 'Add' : 'Sold out'}
          </button>
        )}
      </div>
    </li>
  );
};

export default MenuItem;
