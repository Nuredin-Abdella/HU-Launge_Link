import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import loungeService from '../services/loungeService';

const Lounges = () => {
    const [lounges, setLounges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [error, setError] = useState(null);
    const [showLoginPrompt, setShowLoginPrompt] = useState(false);
    const [selectedLounge, setSelectedLounge] = useState(null);
    const [showLoungeDetails, setShowLoungeDetails] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchLounges = async () => {
            try {
                const loungesData = await loungeService.getAllLounges();
                setLounges(loungesData);
                setError(null);
            } catch (error) {
                console.error('Failed to fetch lounges:', error);
                setError('Failed to load lounges. Showing sample data.');
                setLounges([
                    { id: 1, name: 'KT Lounge', description: 'A cozy space for studying and relaxation with comfortable seating and natural lighting.', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', location: 'Building A, Floor 2', capacity: 30, amenities: 'WiFi, Power outlets, Whiteboards', menu: ['Coca-Cola', 'Fanta Orange', 'Sprite', 'Ethiopian Coffee', 'Hot Tea', 'Croissant', 'Sandwich'] },
                    { id: 2, name: 'KIRU Lounge', description: 'Modern lounge with collaborative workspaces and high-speed internet.', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', location: 'Building B, Floor 1', capacity: 25, amenities: 'WiFi, Video conferencing, Printing', menu: ['Fresh Orange Juice', 'Ethiopian Coffee', 'Injera with Wot', 'Pasta', 'Rice with Vegetables', 'Chocolate Cake'] },
                    { id: 3, name: 'DEMBEL Lounge', description: 'Quiet study area perfect for focused individual work.', image: 'https://images.unsplash.com/photo-1505798577917-a65157d3320a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', location: 'Building C, Floor 3', capacity: 20, amenities: 'Silent zone, Individual desks, Reading lamps', menu: ['Sprite', 'Hot Tea', 'Croissant', 'Sandwich'] },
                    { id: 4, name: 'ASUMA Lounge', description: 'Social hub with group discussion areas and presentation facilities.', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', location: 'Building A, Floor 1', capacity: 35, amenities: 'Group tables, Presentation screen, Coffee station', menu: ['Coca-Cola', 'Fanta Orange', 'Fresh Orange Juice', 'Ethiopian Coffee', 'Injera with Wot', 'Pasta', 'Chocolate Cake'] },
                    { id: 5, name: 'WELLAGA Lounge', description: 'Tech-enabled lounge with charging stations and digital resources.', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', location: 'Building D, Floor 2', capacity: 28, amenities: 'Charging stations, VR equipment, Digital library', menu: ['Coca-Cola', 'Sprite', 'Ethiopian Coffee', 'Croissant', 'Sandwich'] },
                    { id: 6, name: 'RAWDA Lounge', description: 'Green space with plants and natural elements for a refreshing environment.', image: 'https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', location: 'Building E, Ground Floor', capacity: 22, amenities: 'Plants, Natural light, Relaxation corner', menu: ['Fresh Orange Juice', 'Hot Tea', 'Croissant'] },
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchLounges();
    }, []);

    const filteredLounges = lounges.filter(lounge =>
        lounge.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lounge.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleBookClick = (lounge) => {
        const token = localStorage.getItem('token');
        if (!token) {
            setShowLoginPrompt(true);
        } else {
            navigate('/student');
        }
    };

    const handleViewDetails = (lounge) => {
        setSelectedLounge(lounge);
        setShowLoungeDetails(true);
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-900">
            <Header />

            {/* Hero Section */}
            <div
                className="pt-32 pb-20 bg-cover bg-center relative"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
                }}
            >
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-light text-white mb-4">Our Lounges</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Discover our comfortable and inspiring lounges designed to enhance your study and social experience.
                    </p>
                </div>
            </div>

            {/* Search Section */}
            <div className="py-8 bg-gray-800">
                <div className="container mx-auto px-6">
                    <div className="max-w-xl mx-auto">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search lounges..."
                                className="w-full py-4 px-6 pr-12 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <svg
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="container mx-auto px-6 py-4">
                    <div className="bg-amber-500/20 border border-amber-500 text-amber-400 p-4 rounded-lg">
                        <p>{error}</p>
                    </div>
                </div>
            )}

            {/* Lounges Grid */}
            <div className="py-16 flex-grow bg-gray-900">
                <div className="container mx-auto px-6">
                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-gray-400 mt-4">Loading lounges...</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-light text-white">
                                    Available Lounges
                                    <span className="text-gray-500 text-lg ml-2">
                                        ({filteredLounges.length})
                                    </span>
                                </h2>
                            </div>

                            {filteredLounges.length === 0 ? (
                                <div className="text-center py-12">
                                    <p className="text-gray-400">No lounges found matching your search.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {filteredLounges.map((lounge) => (
                                        <div
                                            key={lounge.id}
                                            className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 border border-gray-700"
                                        >
                                            <div className="h-48 overflow-hidden">
                                                <img
                                                    src={lounge.image}
                                                    alt={lounge.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="p-6">
                                                <h3 className="text-xl font-medium text-white mb-2">{lounge.name}</h3>
                                                <p className="text-gray-400 mb-4 text-sm">{lounge.description}</p>
                                                <div className="space-y-2 mb-4">
                                                    <div className="flex items-center text-gray-500 text-sm">
                                                        <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        </svg>
                                                        <span>{lounge.location}</span>
                                                    </div>
                                                    <div className="flex items-center text-gray-500 text-sm">
                                                        <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                                        </svg>
                                                        <span>Capacity: {lounge.capacity}</span>
                                                    </div>
                                                </div>
                                                <div className="mb-4">
                                                    <p className="text-amber-500 text-xs uppercase tracking-wider mb-1">Amenities</p>
                                                    <p className="text-gray-400 text-sm">{lounge.amenities}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleViewDetails(lounge)}
                                                        className="flex-1 bg-gray-700 text-white py-3 rounded hover:bg-gray-600 transition-all duration-300 text-sm uppercase tracking-wider"
                                                    >
                                                        Details
                                                    </button>
                                                    <button
                                                        onClick={() => handleBookClick(lounge)}
                                                        className="flex-1 bg-transparent border border-amber-500 text-amber-500 py-3 rounded hover:bg-amber-500 hover:text-black transition-all duration-300 text-sm uppercase tracking-wider"
                                                    >
                                                        Book
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            <Footer />

            {/* Login Prompt Modal */}
            {showLoginPrompt && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-gray-900 rounded-lg p-8 w-full max-w-md border border-gray-700 text-center">
                        <div className="mb-6">
                            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl text-white mb-2">Login Required</h2>
                            <p className="text-gray-400">Please login or register to book a lounge</p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => navigate('/login')}
                                className="w-full bg-amber-500 text-black py-3 rounded font-medium hover:bg-amber-400 transition-colors"
                            >
                                Login
                            </button>
                            <button
                                onClick={() => navigate('/register')}
                                className="w-full bg-gray-700 text-white py-3 rounded hover:bg-gray-600 transition-colors"
                            >
                                Register
                            </button>
                            <button
                                onClick={() => setShowLoginPrompt(false)}
                                className="w-full bg-transparent border border-gray-700 text-gray-400 py-3 rounded hover:border-gray-600 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Lounge Details Modal */}
            {showLoungeDetails && selectedLounge && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                    <div className="bg-gray-900 rounded-lg w-full max-w-2xl border border-gray-700 max-h-[90vh] overflow-y-auto">
                        <div className="relative">
                            <img src={selectedLounge.image} alt={selectedLounge.name} className="w-full h-48 object-cover" />
                            <button
                                onClick={() => setShowLoungeDetails(false)}
                                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="p-6">
                            <h2 className="text-2xl text-white mb-2">{selectedLounge.name}</h2>
                            <p className="text-gray-400 mb-4">{selectedLounge.description}</p>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-gray-800 p-3 rounded">
                                    <p className="text-gray-500 text-xs uppercase">Location</p>
                                    <p className="text-white">{selectedLounge.location}</p>
                                </div>
                                <div className="bg-gray-800 p-3 rounded">
                                    <p className="text-gray-500 text-xs uppercase">Capacity</p>
                                    <p className="text-white">{selectedLounge.capacity} people</p>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-amber-400 text-lg mb-3">Amenities</h3>
                                <div className="flex flex-wrap gap-2">
                                    {selectedLounge.amenities?.split(', ').map((amenity, idx) => (
                                        <span key={idx} className="bg-gray-800 px-3 py-1 rounded text-gray-300 text-sm">
                                            {amenity}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {selectedLounge.menu && (
                                <div className="mb-6">
                                    <h3 className="text-amber-400 text-lg mb-3">Available Menu & Drinks</h3>
                                    <div className="bg-gray-800 p-4 rounded">
                                        <ul className="space-y-2">
                                            {selectedLounge.menu.map((item, idx) => (
                                                <li key={idx} className="text-gray-300 flex items-center">
                                                    <span className="text-amber-500 mr-2">•</span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowLoungeDetails(false)}
                                    className="flex-1 bg-gray-700 text-white py-3 rounded hover:bg-gray-600"
                                >
                                    Close
                                </button>
                                <button
                                    onClick={() => {
                                        setShowLoungeDetails(false);
                                        handleBookClick(selectedLounge);
                                    }}
                                    className="flex-1 bg-amber-500 text-black py-3 rounded font-medium hover:bg-amber-400"
                                >
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Lounges;
