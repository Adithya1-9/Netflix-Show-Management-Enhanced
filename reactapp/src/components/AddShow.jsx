import React, { useState } from 'react';
import axios from 'axios';

const AddShow = ({ onShowAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    releaseYear: '',
    rating: '',
    duration: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/shows/addShow', {
        ...formData,
        releaseYear: parseInt(formData.releaseYear),
        rating: parseInt(formData.rating),
        duration: parseInt(formData.duration)
      });
      setFormData({
        title: '',
        genre: '',
        releaseYear: '',
        rating: '',
        duration: ''
      });
      onShowAdded();
    } catch (error) {
      console.error('Error adding show:', error);
    }
  };

  return (
    <div>
      <h2>Add New Show</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={formData.genre}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="releaseYear"
          placeholder="Release Year"
          value={formData.releaseYear}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="rating"
          placeholder="Rating"
          value={formData.rating}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="duration"
          placeholder="Duration"
          value={formData.duration}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Show</button>
      </form>
    </div>
  );
};

export default AddShow;