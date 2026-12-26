// The API gives prices in paise. Items with variants only have a defaultPrice.
export const getPricePaise = (item) => item.price || item.defaultPrice || 0;

export const formatRupees = (paise) => `₹${(paise / 100).toFixed(2)}`;

export const getCartTotalPaise = (items) =>
  items.reduce((total, item) => total + getPricePaise(item) * item.quantity, 0);
