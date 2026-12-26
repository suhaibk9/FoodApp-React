import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Checkout, { validate } from '../Checkout';
import Success from '../Success';
import cartReducer, { addItem, setRestaurantName } from '../../utils/cartSlice';

jest.mock('react-confetti', () => () => null);

const renderWithCart = (page) => {
  const store = configureStore({ reducer: { cart: cartReducer } });
  store.dispatch(setRestaurantName('Namaste'));
  store.dispatch(addItem({ id: '1', name: 'Masala Dosa', price: 1990 }));
  render(
    <Provider store={store}>
      <MemoryRouter>{page}</MemoryRouter>
    </Provider>
  );
  return store;
};

const fillIn = () => {
  const type = (label, value) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  type('Name', "Zoë O'Brien");
  type('Phone number', '+44 7700 900123');
  type('Delivery address', '1 Test Street');
};

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

it('validates each field', () => {
  expect(Object.keys(validate({ name: ' ', number: '12', address: '' }))).toEqual(
    ['name', 'number', 'address']
  );
  expect(
    validate({ name: 'José', number: '+91 98765-43210', address: 'x' })
  ).toEqual({});
});

it('shows field errors and does not call the payment API', () => {
  global.fetch = jest.fn();
  renderWithCart(<Checkout />);
  fireEvent.click(screen.getByRole('button', { name: 'Place Order' }));
  expect(screen.getByLabelText('Name')).toHaveFocus();
  expect(screen.getByLabelText('Name')).toBeInvalid();
  expect(global.fetch).not.toHaveBeenCalled();
});

it('sends a whole number of paise and recovers from a failure', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: async () => ({}) })
  );
  renderWithCart(<Checkout />);
  fillIn();
  fireEvent.click(screen.getByLabelText('Express Delivery (₹50)'));
  expect(screen.getByText('Total: ₹69.90')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Place Order' }));

  expect(await screen.findByRole('alert')).toBeInTheDocument();
  expect(JSON.parse(global.fetch.mock.calls[0][1].body)).toEqual({
    totalAmount: 6990,
  });
  expect(screen.getByRole('button', { name: 'Place Order' })).toBeEnabled();
  expect(localStorage.getItem('orderSummary')).toBeNull();
  console.error.mockRestore();
});

it('shows a new order on the success page and empties the cart', async () => {
  const items = [{ id: '1', name: 'Masala Dosa', quantity: 1 }];
  localStorage.setItem(
    'orderSummary',
    JSON.stringify({ items, restaurantName: 'Namaste', totalQuantity: 1 })
  );
  const store = renderWithCart(<Success />);
  expect(screen.getByText('Masala Dosa')).toBeInTheDocument();
  await waitFor(() => expect(store.getState().cart.items).toEqual([]));
});

it('keeps the cart when the success page is opened without an order', () => {
  const store = renderWithCart(<Success />);
  expect(screen.getByText('No order found')).toBeInTheDocument();
  expect(store.getState().cart.items).toHaveLength(1);
});
