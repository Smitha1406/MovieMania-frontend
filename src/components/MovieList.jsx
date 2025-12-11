// src/components/MovieList.jsx
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faEdit, faTrash, faEye } from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = 'http://localhost:5000/movies';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchMovies = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(API_BASE_URL);
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await axios.delete(`${API_BASE_URL}/${id}`);
        setMovies(movies.filter(movie => movie.id !== id));
        alert('Film deleted successfully!');
      } catch (error) {
        console.error('Error deleting movie:', error);
        alert('Failed to delete film.');
      }
    }
  };

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const MovieCard = ({ movie }) => (
    <div className="glass-card rounded-2xl overflow-hidden transform transition-all duration-500 hover:scale-[1.05] group relative border border-white/80 hover:shadow-float">
      
      {/* Poster */}
      <div className="w-full h-80 lg:h-96 poster-lazy overflow-hidden">
        <img 
          src={movie.poster_url} 
          alt={movie.title} 
          className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-70" 
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://via.placeholder.com/300x450/D1E6E4/3A405A?text=Image+Missing";
          }}
        />
      </div>

      <div className="p-4">
        {/* Title (Elegant Font) */}
        <h3 className="text-xl lg:text-2xl font-heading font-bold text-primary-deep truncate transition-colors duration-200 group-hover:text-accent-coral">
            {movie.title}
        </h3>
        
        {/* Genre and Rating Block */}
        <div className="flex justify-between items-center mt-2 border-b border-gray-200 pb-2">
            <p className="text-sm text-light-gray font-medium capitalize">{movie.genre}</p>
            <div className="flex items-center text-primary-deep font-bold text-xl">
                <FontAwesomeIcon icon={faStar} className="text-star-gold mr-1 text-base" />
                {movie.rating}
            </div>
        </div>
        
        {/* Description Snippet */}
        <p className="text-dark-text/80 text-sm mt-3 line-clamp-2">
          {movie.description.substring(0, 80)}...
        </p>
      </div>

      {/* CRUD Buttons (Overlay) - Sentence Case labels */}
      <div className="absolute inset-0 bg-primary-deep/80 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
          <p className="text-white text-xl font-body font-semibold mb-4">Quick Actions</p>
          <div className="flex space-x-4">
              <Link to={`/movie/${movie.id}`} className="p-3 bg-accent-coral rounded-full hover:bg-white transition-all shadow-md hover:scale-120">
                  <FontAwesomeIcon icon={faEye} className="text-white hover:text-accent-coral text-lg" title="View Details" />
              </Link>
              <Link to={`/edit/${movie.id}`} className="p-3 bg-white rounded-full hover:bg-accent-coral transition-all shadow-md hover:scale-120">
                  <FontAwesomeIcon icon={faEdit} className="text-primary-deep hover:text-white text-lg" title="Edit Film" />
              </Link>
              <button onClick={() => handleDelete(movie.id)} className="p-3 bg-white rounded-full hover:bg-red-500 transition-all shadow-md hover:scale-120">
                  <FontAwesomeIcon icon={faTrash} className="text-dark-text/70 hover:text-white text-lg" title="Delete Film" />
              </button>
          </div>
      </div>
    </div>
  );

  if (isLoading) {
    return <div className="text-center p-10 text-2xl text-primary-deep animate-pulse">Loading elegant cinema...</div>;
  }

  return (
    <section aria-label="Movie List Section" className="py-8">
      {/* Search Bar and Heading Block - Sentence Case */}
      <div className="mb-10 flex flex-col md:flex-row justify-between items-center glass-card p-6 rounded-2xl border-l-4 border-accent-coral shadow-float">
        <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-deep mb-4 md:mb-0">The Film Library</h2>
        <input
          type="text"
          placeholder="Search Title or Genre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-3 border-2 border-primary-deep/20 bg-white/80 text-dark-text rounded-lg w-full md:w-96 focus:ring-accent-coral focus:border-accent-coral transition-all shadow-inner placeholder-light-gray"
        />
      </div>

      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8">
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center p-20 text-xl text-light-gray glass-card rounded-xl">
          No films found matching your criteria. 😟
        </div>
      )}
    </section>
  );
};

export default MovieList;