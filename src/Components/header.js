import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AppLogo from '../../assets/AppLogo.jpg';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
];

const CartCount = ({ count }) =>
  count > 0 && (
    <span className="cart-count">
      {count}
      <span className="sr-only"> items</span>
    </span>
  );

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="site-header safe-top"
      onKeyDown={(event) => event.key === 'Escape' && closeMenu()}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2 sm:px-6">
        <Link to="/" className="mr-auto flex items-center" onClick={closeMenu}>
          <img className="h-14 w-14 rounded-lg" src={AppLogo} alt="FoodApp home" />
        </Link>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`site-nav md:flex ${menuOpen ? 'flex' : 'hidden'}`}
        >
          {LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="nav-link"
              onClick={closeMenu}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/cart" className="nav-link" onClick={closeMenu}>
          Cart
          <CartCount count={totalQuantity} />
        </NavLink>

        <button
          type="button"
          className="touch-target rounded-lg hover:bg-stone-100 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
