import { loadCart, saveCart } from '../../utils/cartStorage';

beforeEach(() => localStorage.clear());

it('restores a saved cart', () => {
  saveCart({ items: [{ id: '1', quantity: 3 }], restaurantName: 'Namaste' });
  expect(loadCart()).toMatchObject({
    totalQuantity: 3,
    restaurantName: 'Namaste',
  });
});

it('ignores missing or damaged data', () => {
  expect(loadCart()).toBeUndefined();
  localStorage.setItem('foodapp-cart', '{oops');
  expect(loadCart()).toBeUndefined();
  localStorage.setItem('foodapp-cart', '{"items":[{"quantity":-1}]}');
  expect(loadCart()).toBeUndefined();
});
