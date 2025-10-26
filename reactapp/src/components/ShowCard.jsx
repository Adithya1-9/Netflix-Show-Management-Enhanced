import React from 'react';

const ShowCard = ({ show, onDelete }) => {
  return (
    <div className="show-card">
      <h3>{show.title}</h3>
      <p>Genre: {show.genre}</p>
      <p>Release Year: {show.releaseYear}</p>
      <p>Rating: {show.rating}</p>
      <p>Duration: {show.duration} minutes</p>
      <button onClick={() => onDelete(show.id)}>Delete</button>
    </div>
  );
};

export default ShowCard;