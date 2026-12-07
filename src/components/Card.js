import React from 'react';
import PropTypes from 'prop-types';
import Tag from './Tag';

export default function Card({ title, description, image, link, tags = [] }) {
  return (
    <article className="card">
      {image && <img src={image} alt={`${title} preview`} loading="lazy" />}
      <div className="card-body">
        <h3>{title}</h3>
        <p>{description}</p>
        {tags.length > 0 && (
          <div className="tags">
            {tags.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
        )}
        {link && (
          <a href={link} target="_blank" rel="noreferrer">
            View project
          </a>
        )}
      </div>
    </article>
  );
}

Card.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string,
  link: PropTypes.string,
  tags: PropTypes.arrayOf(PropTypes.string),
};
