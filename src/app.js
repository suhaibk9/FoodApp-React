import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  ScrollRestoration,
} from 'react-router-dom';
import { Provider } from 'react-redux';
import Header from './Components/header';
import Body from './Components/body';
import About from './Components/About';
import Contact from './Components/Contact';
import ErrorPage from './Components/ErrorPage';
import Cart from './Components/Cart';
import Checkout from './Components/Checkout';
import Success from './Components/Success';
import PaymentFailed from './Components/PaymentFailed';
import RestaurantDetails from './Components/ResturantDetails';
import { MotionProvider } from './motion';
import appStore from './utils/appStore';

const App = () => (
  <Provider store={appStore}>
    <MotionProvider>
      <div className="app">
        <Header />
        <Outlet />
        <ScrollRestoration />
      </div>
    </MotionProvider>
  </Provider>
);

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <Body /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/cart', element: <Cart /> },
      { path: '/resturant/:id', element: <RestaurantDetails /> },
      { path: '/checkout', element: <Checkout /> },
      { path: '/success', element: <Success /> },
      { path: '/payment-failed', element: <PaymentFailed /> },
      // The backend may still redirect to this older, misspelt address.
      { path: '/payement-failed', element: <PaymentFailed /> },
    ],
    errorElement: <ErrorPage />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter} />);
