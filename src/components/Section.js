import React from 'react';
import PropTypes from 'prop-types';

export default function Section({ title, children }) {
  return (
    <section className="section" aria-labelledby={`h-${title}`}>
      <h2 id={`h-${title}`}>{title}</h2>
      {children}
    </section>
  );
}

Section.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
};
