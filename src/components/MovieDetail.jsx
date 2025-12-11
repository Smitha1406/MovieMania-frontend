// src/components/MovieDetail.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = 'http://localhost:5000/movies';

const MovieDetail = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                setIsLoading(true);
                const response = await axios.get(`${API_BASE_URL}/${id}`);
                setMovie(response.data);
            } catch (err) {
                setError('Film not found or an error occurred.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchMovie();
    }, [id]);

    if (isLoading) {
        return <div className="text-center p-10 text-2xl text-primary-deep animate-pulse">Retrieving film data...</div>;
    }

    if (error) {
        return <div className="text-center p-10 text-accent-coral text-xl">{error}</div>;
    }

    return (
        <section className="py-10 relative">
            
            {/* Attractive Background for the Section */}
            <div 
                className="absolute inset-0 opacity-10 rounded-2xl pointer-events-none" 
                style={{backgroundImage: 'url(https://images.unsplash.com/photo-1542204165-2fb6190df5e6?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)', backgroundSize: 'cover', backgroundPosition: 'center'}}
            ></div>

            <div className="relative glass-card p-10 rounded-2xl shadow-float border border-white/80">
                
                {/* Back Link - Sentence Case */}
                <Link to="/" className="text-accent-coral hover:text-primary-deep transition-colors mb-8 inline-flex items-center text-lg font-semibold border-b border-accent-coral/50 pb-1">
                    <FontAwesomeIcon icon={faArrowLeft} className="mr-2" /> Back to Library
                </Link>

                <div className="flex flex-col md:flex-row gap-10 mt-6">
                    {/* Poster */}
                    <div className="md:w-1/3 flex-shrink-0 relative group">
                        <img 
                            src={movie.poster_url} 
                            alt={movie.title} 
                            className="w-full h-auto object-cover rounded-xl shadow-aesthetic transition-transform duration-300 transform group-hover:scale-[1.03] border-4 border-primary-deep/30" 
                            onError={(e) => {
                                e.target.onerror = null; 
                                e.target.src = "https://via.placeholder.com/300x450/D1E6E4/3A405A?text=Image+Missing";
                            }}
                        />
                        {/* Rating Badge Overlay */}
                        <div className="absolute top-4 right-4 bg-accent-coral/95 text-white font-bold px-5 py-3 rounded-full text-2xl shadow-float">
                            <FontAwesomeIcon icon={faStar} className="text-star-gold mr-2" />
                            {movie.rating}
                        </div>
                    </div>

                    {/* Details */}
                    <div className="md:w-2/3">
                        {/* Genre - Capitalize */}
                        <p className="text-lg font-medium text-light-gray mb-2 capitalize tracking-wide">{movie.genre}</p>
                        {/* Title - Elegant Font */}
                        <h1 className="text-4xl lg:text-5xl font-heading font-black text-dark-text mb-4 leading-tight">{movie.title}</h1>
                        
                        <div className="mt-8">
                            {/* Heading - Title Case */}
                            <h3 className="text-2xl font-bold text-primary-deep border-l-4 border-accent-coral pl-3 mb-4">Synopsis</h3>
                            <p className="text-dark-text/80 text-lg leading-relaxed bg-white/60 p-5 rounded-lg shadow-inner border border-white/80">{movie.description}</p>
                        </div>

                        {/* Additional Image Placeholder for Attractiveness */}
                        <div className="mt-8 w-full h-48 rounded-lg overflow-hidden shadow-aesthetic border-4 border-accent-coral/30">
                            <img 
                                src="https://via.placeholder.com/800x300/3A405A/FFFFFF?text=Scene+Still+Placeholder" 
                                alt="Movie Scene" 
                                className="w-full h-full object-cover" 
                            />
                        </div>
                        
                        {/* Action buttons - Title Case */}
                        <div className="mt-8 space-x-4">
                            <Link to={`/edit/${movie.id}`} className="bg-primary-deep hover:bg-accent-coral text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 shadow-aesthetic text-lg transform hover:scale-105">
                                Edit Metadata
                            </Link>
                            <Link to="/reviews" className="bg-accent-coral hover:bg-primary-deep text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 shadow-aesthetic text-lg transform hover:scale-105">
                                Add Review
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MovieDetail;