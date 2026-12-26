import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import Body from '../body';
import MOCK_DATA from '../mocks/restListDataMock.json';

const ALL =
  MOCK_DATA.data.cards[1].card.card.gridElements.infoWithStyle.restaurants.map(
    ({ info }) => info
  );

const renderBody = async () => {
  render(
    <BrowserRouter>
      <Body />
    </BrowserRouter>
  );
  await screen.findAllByTestId('res-card');
};

const names = () =>
  screen
    .queryAllByTestId('res-card')
    .map((card) => card.querySelector('h3').textContent);
const search = (value) =>
  fireEvent.change(screen.getByTestId('search-input'), { target: { value } });
const sort = (value) =>
  fireEvent.change(screen.getByTestId('sort-select'), { target: { value } });

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: async () => MOCK_DATA })
  );
});

it('lists every restaurant', async () => {
  await renderBody();
  expect(names()).toEqual(ALL.map(({ name }) => name));
});

it('searches by name', async () => {
  await renderBody();
  const target = ALL[0].name;
  search(target.toUpperCase());
  expect(names()).toContain(target);
  expect(names().length).toBeLessThan(ALL.length);
});

it('keeps the sort order while searching', async () => {
  await renderBody();
  sort('ascRating');
  search('a');
  const ratings = names().map(
    (name) => ALL.find((restaurant) => restaurant.name === name).avgRating
  );
  expect(ratings.length).toBeGreaterThan(1);
  expect(ratings).toEqual([...ratings].sort((a, b) => a - b));
});

it('includes restaurants rated exactly 4 in the 4.0 filter', async () => {
  await renderBody();
  sort('highRate');
  expect(names()).toHaveLength(ALL.filter((r) => r.avgRating >= 4).length);
});

it('offers a way back when nothing matches', async () => {
  await renderBody();
  search('zzzzzz');
  expect(names()).toEqual([]);
  fireEvent.click(screen.getByRole('button', { name: 'Show all restaurants' }));
  expect(names()).toHaveLength(ALL.length);
});

it('reports a failed request instead of an empty list', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  global.fetch = jest.fn(() => Promise.reject(new Error('offline')));
  render(
    <BrowserRouter>
      <Body />
    </BrowserRouter>
  );
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Could not load the restaurants'
  );
  expect(screen.queryByText('No restaurants found')).not.toBeInTheDocument();
  console.error.mockRestore();
});

it('explains a slow server', async () => {
  jest.useFakeTimers();
  global.fetch = jest.fn(() => new Promise(() => {}));
  render(
    <BrowserRouter>
      <Body />
    </BrowserRouter>
  );
  expect(screen.queryByText(/server sleeps/)).not.toBeInTheDocument();
  act(() => jest.advanceTimersByTime(4000));
  expect(screen.getByText(/server sleeps/)).toBeInTheDocument();
  jest.useRealTimers();
});
