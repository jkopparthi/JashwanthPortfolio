import React from 'react';
import PropTypes from 'prop-types';

export default function ResourceItem({ title, image, summary, link }) {
  return (
    <a className="resource" href={link} target="_blank" rel="noreferrer">
      <img src={image} alt="" width="56" height="56" />
      <span>
        <strong>{title}</strong>
        <small>{summary}</small>
      </span>
    </a>
  );
}

ResourceItem.propTypes = {
  title: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  summary: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};
