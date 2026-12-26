import React from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import RestaurantDetails from '../ResturantDetails';
import cartReducer, { addItem, setRestaurantName } from '../../utils/cartSlice';
import MENU from '../mocks/menuResponseMock.json';

const respondWith = (body, ok = true) =>
  Promise.resolve({ ok, status: ok ? 200 : 500, json: async () => body });

const renderMenu = () => {
  const store = configureStore({ reducer: { cart: cartReducer } });
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/resturant/241027']}>
        <Routes>
          <Route path="/resturant/:id" element={<RestaurantDetails />} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
  return store;
};

beforeEach(() => {
  global.fetch = jest.fn(() => respondWith(MENU));
});

it('shows the menu when the menu block is the fifth card', async () => {
  renderMenu();
  expect(
    await screen.findByRole('heading', { name: 'Namaste' })
  ).toBeInTheDocument();
  expect(screen.getByText('12 Main Road, Bangalore')).toBeInTheDocument();
  expect(screen.getByText('Masala Dosa')).toBeInTheDocument();
  expect(screen.getByText('₹79.00')).toBeInTheDocument();
});

it('still finds the menu when the API adds another card', async () => {
  const cards = [{ card: { card: { banner: true } } }, ...MENU.data.cards];
  global.fetch = jest.fn(() => respondWith({ data: { cards } }));
  renderMenu();
  expect(await screen.findByText('Masala Dosa')).toBeInTheDocument();
});

it('opens and closes a nested section', async () => {
  renderMenu();
  const meals = await screen.findByRole('button', { name: /meals/i });
  expect(screen.queryByText('Chicken Biryani')).not.toBeInTheDocument();
  fireEvent.click(meals);
  expect(screen.getByText('Chicken Biryani')).toBeInTheDocument();
  expect(meals).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(meals);
  expect(screen.queryByText('Chicken Biryani')).not.toBeInTheDocument();
});

it('adds, increases and removes an item', async () => {
  const store = renderMenu();
  fireEvent.click(
    await screen.findByRole('button', { name: 'Add Masala Dosa to cart' })
  );
  fireEvent.click(screen.getByRole('button', { name: 'One more Masala Dosa' }));
  expect(store.getState().cart.totalQuantity).toBe(2);
  expect(store.getState().cart.restaurantName).toBe('Namaste');
  fireEvent.click(screen.getByRole('button', { name: 'One less Masala Dosa' }));
  fireEvent.click(screen.getByRole('button', { name: 'Remove Masala Dosa' }));
  expect(store.getState().cart.items).toEqual([]);
});

it('does not let a sold out item be ordered, and can hide it', async () => {
  renderMenu();
  expect(await screen.findByRole('button', { name: 'Sold out' })).toBeDisabled();
  fireEvent.click(screen.getByLabelText('Hide sold out'));
  expect(screen.queryByText('Rava Idli')).not.toBeInTheDocument();
});

it('searches across closed sections and filters by veg', async () => {
  renderMenu();
  fireEvent.change(await screen.findByLabelText('Search this menu'), {
    target: { value: 'biryani' },
  });
  expect(screen.getByText('Chicken Biryani')).toBeInTheDocument();
  expect(screen.queryByText('Masala Dosa')).not.toBeInTheDocument();
  fireEvent.click(screen.getByLabelText('Veg only'));
  expect(screen.getByText('No matching dishes')).toBeInTheDocument();
});

it('asks before replacing a cart from another restaurant', async () => {
  const store = renderMenu();
  store.dispatch(setRestaurantName('Other Place'));
  store.dispatch(addItem({ id: '99', name: 'Pizza', price: 100 }));
  const add = await screen.findByRole('button', {
    name: 'Add Masala Dosa to cart',
  });

  window.confirm = jest.fn(() => false);
  fireEvent.click(add);
  expect(store.getState().cart.items.map((item) => item.id)).toEqual(['99']);

  window.confirm = jest.fn(() => true);
  fireEvent.click(add);
  expect(store.getState().cart.items.map((item) => item.id)).toEqual(['1']);
});

it('shows an error and recovers on retry', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  global.fetch = jest
    .fn()
    .mockImplementationOnce(() => respondWith({}, false))
    .mockImplementationOnce(() => respondWith(MENU));
  renderMenu();
  expect(await screen.findByRole('alert')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findByText('Masala Dosa')).toBeInTheDocument();
  console.error.mockRestore();
});
