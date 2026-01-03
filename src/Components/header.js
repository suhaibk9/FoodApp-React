import React, { useState } from 'react';
import { LOGO_URL } from '../utils/constants';
import AppLogo from '../../assets/AppLogo.jpg';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnelineStatus';
import { useSelector } from 'react-redux';

const Header = () => {
  const [login, setLogin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const onlineStatus = useOnlineStatus();
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const handleLogin = () => {
    setLogin(!login);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-white to-gray-100 shadow-lg sticky top-0 z-50 safe-top">
      <div className="container mx-auto flex justify-between items-center p-2 md:p-4">
        <div className="flex items-center">
          <Link to="/">
            <img 
              className="w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20 rounded-lg" 
              src={AppLogo} 
              alt="Food Delivery Logo" 
            />
          </Link>
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-200 touch-manipulation"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        <nav
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } md:flex absolute md:relative top-full left-0 right-0 
          bg-white md:bg-transparent shadow-lg md:shadow-none
          flex-col md:flex-row w-full md:w-auto`}
        >
          <ul className="flex flex-col md:flex-row md:space-x-6 lg:space-x-8 text-base md:text-lg font-semibold">
            <li className="border-b md:border-none border-gray-100">
              <Link
                to="/"
                className="nav-link block px-4 py-3 md:py-2 md:px-1 hover:bg-gray-50 md:hover:bg-transparent"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li className="border-b md:border-none border-gray-100">
              <Link
                to="/about"
                className="nav-link block px-4 py-3 md:py-2 md:px-1 hover:bg-gray-50 md:hover:bg-transparent"
                onClick={() => setMenuOpen(false)}
              >
                About Us
              </Link>
            </li>
            <li className="border-b md:border-none border-gray-100">
              <Link
                to="/contact"
                className="nav-link block px-4 py-3 md:py-2 md:px-1 hover:bg-gray-50 md:hover:bg-transparent"
                onClick={() => setMenuOpen(false)}
              >
                Contact Us
              </Link>
            </li>
            <li className="border-b md:border-none border-gray-100">
              <Link
                to="/cart"
                className="nav-link block px-4 py-3 md:py-2 md:px-1 hover:bg-gray-50 md:hover:bg-transparent relative"
                onClick={() => setMenuOpen(false)}
              >
                Cart
                {totalQuantity > 0 && (
                  <span className="ml-1 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white bg-orange-500 rounded-full">
                    {totalQuantity}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
