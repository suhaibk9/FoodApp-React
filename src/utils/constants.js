const CDN_URL =
  'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/';

// For a local backend, change this to http://localhost:3001
// `npm start` uses the proxy in .proxyrc.json, because the live backend only
// accepts requests from the deployed site.
const BACKEND_URL =
  process.env.NODE_ENV === 'development'
    ? '/backend'
    : 'https://foodapp-react-backend.onrender.com';

const API_URL = `${BACKEND_URL}/restaurants`;
const MENU_URL = `${BACKEND_URL}/restaurants`;
const Payment_URL = `${BACKEND_URL}/create-checkout-session`;

export { CDN_URL, API_URL, MENU_URL, Payment_URL };
