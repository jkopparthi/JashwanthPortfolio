import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

export default function NavBar({ name, links }) {
  return (
    <header className="navbar">
      <span className="brand">{name}</span>
      <nav aria-label="Main">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

NavBar.propTypes = {
  name: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(
    PropTypes.shape({ to: PropTypes.string, label: PropTypes.string }),
  ).isRequired,
};
