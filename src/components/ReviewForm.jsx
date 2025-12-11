// src/components/ReviewForm.jsx
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapPin, faCheckCircle } from '@fortawesome/free-solid-svg-icons';

// Helper component for input fields
const InputField = ({ label, id, name, type = "text", value, onChange, error, rows = 1, min, max, step }) => (
    <div className="mb-5">
        <label htmlFor={id} className="block text-dark-text font-semibold mb-2 text-lg">{label}</label>
        {rows > 1 ? (
            <textarea id={id} name={name} value={value} onChange={onChange} rows={rows}
                className="w-full p-3 bg-white/70 border-2 border-primary-deep/20 text-dark-text rounded-lg focus:border-accent-coral focus:ring-accent-coral transition-all resize-none shadow-inner" />
        ) : (
            <input type={type} id={id} name={name} value={value} onChange={onChange} min={min} max={max} step={step}
                className="w-full p-3 bg-white/70 border-2 border-primary-deep/20 text-dark-text rounded-lg focus:border-accent-coral focus:ring-accent-coral transition-all shadow-inner" />
        )}
        {error && <p className="text-accent-coral text-sm mt-1 font-medium">{error}</p>}
    </div>
);

const ReviewForm = () => {
    const [formData, setFormData] = useState({
        userName: '',
        email: '',
        movieTitle: '',
        rating: 5,
        reviewText: ''
    });
    const [geolocation, setGeolocation] = useState({ lat: null, lon: null, error: null });
    const [formErrors, setFormErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setGeolocation({ lat: position.coords.latitude, lon: position.coords.longitude, error: null });
                },
                (err) => {
                    setGeolocation(prev => ({ ...prev, error: `Geolocation Error: ${err.message}` }));
                }
            );
        } else {
            setGeolocation(prev => ({ ...prev, error: 'Geolocation is not supported by this browser.' }));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        let errors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.userName) errors.userName = "User Name is required.";
        if (!formData.email) errors.email = "Email is required.";
        else if (!emailRegex.test(formData.email)) errors.email = "Invalid email format.";
        if (!formData.movieTitle) errors.movieTitle = "Movie Title is required.";
        if (formData.rating < 1 || formData.rating > 10) errors.rating = "Rating must be between 1 and 10.";
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            console.log("--- Review Form Submission Data ---", formData, "Geolocation:", geolocation);
            setIsSubmitted(true);
            setFormData({ userName: '', email: '', movieTitle: '', rating: 5, reviewText: '' }); 
            setTimeout(() => setIsSubmitted(false), 3000);
        }
    };

    return (
        <section className="py-10 max-w-xl mx-auto">
            
            {/* Heading in Title Case */}
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-center mb-8 text-primary-deep border-b-4 border-accent-coral/50 pb-2">
                Submit Your Verdict
            </h2>

            <div className="glass-card p-0 rounded-2xl shadow-float border border-white/80 overflow-hidden">
                
                {/* Aesthetic Header Image for the Form */}
                <div className="w-full h-32 bg-primary-deep relative">
                    <img 
                        src="https://images.unsplash.com/photo-1542204165-2fb6190df5e6?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                        alt="Film Strip" 
                        className="w-full h-full object-cover opacity-30" 
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <p className="text-white font-heading text-3xl font-bold tracking-wider">Leave a Mark</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-8">
                    
                    {isSubmitted && (
                        <div className="bg-accent-coral/80 text-white p-4 rounded-lg mb-6 text-center border-l-4 border-primary-deep font-semibold shadow-aesthetic">
                            <FontAwesomeIcon icon={faCheckCircle} className="mr-2" /> Review Sent Successfully!
                        </div>
                    )}

                    {/* Geolocation Display - Elegant Box */}
                    <div className="mb-6 bg-white/60 p-4 rounded-lg text-base border-l-4 border-primary-deep/50 shadow-inner">
                        {geolocation.lat && geolocation.lon ? (
                            <p className="text-primary-deep font-semibold">
                                <FontAwesomeIcon icon={faMapPin} className="mr-2" /> Geo-Tag: Lat **{geolocation.lat.toFixed(4)}**, Lon **{geolocation.lon.toFixed(4)}**
                            </p>
                        ) : geolocation.error ? (
                            <p className="text-accent-coral font-medium">⚠️ {geolocation.error}</p>
                        ) : (
                            <p className="text-light-gray">Requesting Geo-Tag...</p>
                        )}
                    </div>

                    {/* Form Fields */}
                    <InputField label="Your Name/Handle" id="userName" name="userName" value={formData.userName} onChange={handleChange} error={formErrors.userName} />
                    <InputField label="Contact Email" id="email" name="email" type="email" value={formData.email} onChange={handleChange} error={formErrors.email} />
                    <InputField label="Movie Title" id="movieTitle" name="movieTitle" value={formData.movieTitle} onChange={handleChange} error={formErrors.movieTitle} />
                    <InputField label="Rating (1-10)" id="rating" name="rating" type="number" value={formData.rating} onChange={handleChange} min="1" max="10" step="0.5" error={formErrors.rating} />
                    <InputField label="Detailed Review" id="reviewText" name="reviewText" value={formData.reviewText} onChange={handleChange} rows={4} />

                    {/* Button text in Title Case */}
                    <button type="submit" 
                            className="w-full bg-accent-coral hover:bg-primary-deep text-white font-bold py-3 rounded-xl transition-all duration-300 text-xl shadow-aesthetic mt-6 transform hover:scale-[1.01]">
                        Submit Review
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ReviewForm;