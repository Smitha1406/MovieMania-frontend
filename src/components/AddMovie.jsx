// src/components/AddMovie.jsx (FINAL FIX: Imported Local Image)
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

// 🌟 FIX: IMPORT THE LOCAL IMAGE FILE 🌟
// This creates a public URL path that the browser can understand.
import sidebarImage from '../assets/image.jpg'; 

const API_BASE_URL = 'http://localhost:5000/movies';

// Helper component for input fields (No Change)
const InputField = ({ label, id, name, type = "text", value, onChange, required = false, step, min, max, rows = 1 }) => (
    <div className="mb-5">
        <label htmlFor={id} className="block text-dark-text font-semibold mb-2 text-lg">{label}</label>
        {rows > 1 ? (
            <textarea id={id} name={name} value={value} onChange={onChange} required={required} rows={rows}
                className="w-full p-3 bg-white/70 border-2 border-primary-deep/20 text-dark-text rounded-lg focus:border-accent-coral focus:ring-accent-coral transition-all resize-none shadow-inner" />
        ) : (
            <input type={type} id={id} name={name} value={value} onChange={onChange} required={required} step={step} min={min} max={max}
                className="w-full p-3 bg-white/70 border-2 border-primary-deep/20 text-dark-text rounded-lg focus:border-accent-coral focus:ring-accent-coral transition-all shadow-inner" />
        )}
    </div>
);

const AddMovie = () => {
    // ... (State and logic remains the same)
    const [formData, setFormData] = useState({
        title: '',
        genre: '',
        description: '',
        poster_url: '',
        rating: '',
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = !!id;

    useEffect(() => {
        if (isEditMode) {
            const fetchMovie = async () => {
                try {
                    const response = await axios.get(`${API_BASE_URL}/${id}`);
                    setFormData(response.data);
                } catch (err) {
                    setError('Failed to fetch film details for editing.');
                }
            };
            fetchMovie();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            if (isEditMode) {
                await axios.put(`${API_BASE_URL}/${id}`, formData);
                setMessage('Film updated successfully!');
            } else {
                await axios.post(API_BASE_URL, formData);
                setMessage('Film added successfully!');
                setFormData({ title: '', genre: '', description: '', poster_url: '', rating: '' });
            }
            setTimeout(() => { navigate('/'); }, 1500);
        } catch (err) {
            const errorMsg = err.response?.data?.errors ? err.response.data.errors.map(e => e.msg).join(', ') : 'An unknown error occurred.';
            setError(`Submission failed: ${errorMsg}`);
        }
    };

    return (
        <section className="py-10 max-w-5xl mx-auto">
            {/* Heading in Title Case */}
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-center mb-8 text-primary-deep border-b-4 border-accent-coral/50 pb-2">
                {isEditMode ? 'Edit Film Metadata' : 'Create New Film Entry'}
            </h2>
            
            {message && <div className="bg-green-100/80 text-green-700 p-4 rounded-lg mb-6 border-l-4 border-accent-coral shadow-aesthetic">{message}</div>}
            {error && <div className="bg-red-100/80 text-red-700 p-4 rounded-lg mb-6 border-l-4 border-primary-deep shadow-aesthetic">{error}</div>}

            <div className="flex glass-card rounded-2xl shadow-float border border-white/80 overflow-hidden">
                
                {/* 1. Aesthetic Image/Graphic Sidebar */}
                <div className="hidden lg:block lg:w-1/3 bg-primary-deep/90 p-8 flex flex-col justify-center items-center">
                    <img 
                        // **FIXED SRC:** Using the imported variable instead of a local file path string
                        src={sidebarImage} 
                        alt="Clapperboard and Film Reel" 
                        className="w-full h-auto object-cover rounded-xl shadow-float border-4 border-white/50 opacity-90"
                    />
                    <p className="text-white/80 text-center mt-4 font-heading text-lg italic">
                        "Documenting cinematic history."
                    </p>
                </div>
                
                {/* 2. Form Area */}
                <form onSubmit={handleSubmit} className="w-full lg:w-2/3 p-10">
                    <InputField label="Film Title" id="title" name="title" value={formData.title} onChange={handleChange} required />
                    <InputField label="Genre" id="genre" name="genre" value={formData.genre} onChange={handleChange} required />
                    <InputField label="Description" id="description" name="description" value={formData.description} onChange={handleChange} required rows={4} />
                    <InputField label="Poster URL (Optional)" id="poster_url" name="poster_url" type="url" value={formData.poster_url} onChange={handleChange} />
                    <InputField label="Rating (0.0 to 10.0)" id="rating" name="rating" type="number" value={formData.rating} onChange={handleChange} required step="0.1" min="0" max="10" />

                    <button type="submit" 
                            className="w-full bg-primary-deep hover:bg-accent-coral text-white font-bold py-3 rounded-xl transition-all duration-300 text-xl shadow-aesthetic mt-6 transform hover:scale-[1.01]">
                        {isEditMode ? 'Update Film' : 'Add Film'}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default AddMovie;