import React from 'react';
import PropTypes from 'prop-types';

export default function Tag({ label }) {
  return <span className="tag">{label}</span>;
}

Tag.propTypes = { label: PropTypes.string.isRequired };
