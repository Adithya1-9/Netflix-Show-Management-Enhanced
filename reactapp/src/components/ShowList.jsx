import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ShowCard from './ShowCard';

const ShowList = () => {
  const [shows, setShows] = useState([]);

  const fetchShows = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/shows/allShows');
      setShows(response.data);
    } catch (error) {
      console.error('Error fetching shows:', error);
    }
  };

  useEffect(() => {
    fetchShows();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/shows/${id}`);
      fetchShows();
    } catch (error) {
      console.error('Error deleting show:', error);
    }
  };

  const handleSort = () => {
    const sortedShows = [...shows].sort((a, b) => b.rating - a.rating);
    setShows(sortedShows);
  };

  return (
    <div>
      <h2>Show List</h2>
      <button onClick={handleSort}>Sort by Rating</button>
      <div className="shows-container">
        {shows.map(show => (
          <ShowCard key={show.id} show={show} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default ShowList;