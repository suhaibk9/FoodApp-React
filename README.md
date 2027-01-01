# FoodApp

A food ordering demo built with React. Browse restaurants in Bangalore, fill a cart from a real menu, and pay through Stripe in test mode. It's only a demo, so nothing gets delivered.

**[Open the app](https://foodapp-react-peach.vercel.app/)**. The backend sleeps on its free tier, so the first load can be slow; the app tells you when that's what you're waiting for.

![FoodApp home page with five plates of food and a restaurant search](docs/screenshots/home-desktop.webp)

## From menu to payment

![Namaste's menu with filters on the left and a cart bar at the bottom](docs/screenshots/menu-desktop.webp)

You can search a menu, or filter it to vegetarian or in-stock dishes. A cart holds one restaurant at a time, and adding a dish from somewhere else asks before it clears what you had.

![Checkout form with the order total and Stripe test card details](docs/screenshots/checkout-desktop.webp)

Use the card `4242 4242 4242 4242`, expiry `12/34`, CVC `567`. Placing the order takes you to Stripe's hosted payment page, and you come back to `/success` or `/payment-failed`.

<p>
  <img src="docs/screenshots/home-mobile.webp" width="32%" alt="Home page on a phone">
  <img src="docs/screenshots/menu-mobile.webp" width="32%" alt="Menu on a phone">
  <img src="docs/screenshots/cart-mobile.webp" width="32%" alt="Cart on a phone">
</p>

## Inside the code

Restaurant and menu data has the shape of Swiggy's own API, which is a deep list of cards whose order changes. `src/utils/parseMenu.js` looks for each card by what's inside it. If it recognises nothing it throws, and the page shows an error with a retry button.

Prices stay in paise until the moment they're displayed. Some dishes with variants have only a `defaultPrice`, and `src/utils/money.js` is the one place that deals with that.

The cart is a Redux slice copied to `localStorage` whenever its items change. It survives a refresh or a failed payment. The success page clears it and keeps the order summary in `sessionStorage`, so reloading doesn't lose it.

`useFetch` handles loading, slow, error and retry states for both the restaurant list and the menus.

The plates on the home page use photos from the first five restaurants. They slide at different depths as the mouse moves, and drift apart a little when you scroll.

Yes, the route is `/resturant/:id`. The typo is old, and fixing it would break existing links.

## Running it

The project uses React 18, Redux Toolkit, React Router 6, Tailwind CSS 3 and Framer Motion. Parcel bundles it, and the tests run on Jest with React Testing Library. It expects Node 24.

```bash
npm install
npm start
```

There are no environment variables. In development, `.proxyrc.json` forwards `/backend` to the hosted API, because that API only accepts calls from the live site. To use a local backend, change `BACKEND_URL` in `src/utils/constants.js`.

Stripe's return address is set in the backend, so paying from localhost may not bring you back to localhost.

```bash
npm test
npm run build
```

The tests cover search and sorting, the cart and its saved copy, checkout validation, and menus with missing data.

## Contact

Suhaib Khan · [suhaibk9.in](https://suhaibk9.in) · [LinkedIn](https://www.linkedin.com/in/suhaibk9/) · [suhaib0900@gmail.com](mailto:suhaib0900@gmail.com)
