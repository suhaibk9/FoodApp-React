const CART_KEY = 'foodapp-cart';

// Returns the saved cart, or undefined so Redux falls back to an empty one.
export const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    const valid =
      Array.isArray(saved?.items) &&
      saved.items.every((item) => item?.id && item.quantity > 0);
    if (!valid) return undefined;
    return {
      items: saved.items,
      totalQuantity: saved.items.reduce((sum, item) => sum + item.quantity, 0),
      restaurantName: saved.restaurantName || '',
      orderSummary: null,
    };
  } catch {
    return undefined;
  }
};

export const saveCart = ({ items, restaurantName }) => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify({ items, restaurantName }));
  } catch {
    // Storage is full or blocked. The cart still works until the tab closes.
  }
};
