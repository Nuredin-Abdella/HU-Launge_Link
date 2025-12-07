import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CafeteriaHome = () => {
    const navigate = useNavigate();

    const lounges = [
        { id: 1, name: 'KT Lounge', description: 'A cozy space for studying and relaxation with comfortable seating and natural lighting.', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80' },
        { id: 2, name: 'KIRU Lounge', description: 'Modern lounge with collaborative workspaces and high-speed internet.', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80' },
        { id: 3, name: 'DEMBEL Lounge', description: 'Quiet study area perfect for focused individual work.', image: 'https://images.unsplash.com/photo-1505798577917-a65157d3320a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80' },
        { id: 4, name: 'ASUMA Lounge', description: 'Social hub with group discussion areas and presentation facilities.', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80' },
        { id: 5, name: 'WELLAGA Lounge', description: 'Tech-enabled lounge with charging stations and digital resources.', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80' },
        { id: 6, name: 'RAWDA Lounge', description: 'Green space with plants and natural elements for a refreshing environment.', image: 'https://images.unsplash.com/photo-1505798577917-a65157d3320a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80' },
    ];

    const menuCategories = [
        { id: 1, name: 'Drinks', items: 12 },
        { id: 2, name: 'Snacks', items: 8 },
        { id: 3, name: 'Meals', items: 15 },
        { id: 4, name: 'Desserts', items: 10 },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            {/* Hero Section */}
            <section className="hero-section">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center">
                        <div className="md:w-1/2 mb-10 md:mb-0">
                            <h1 className="hero-title">
                                Welcome to HU LoungeLink Cafeteria
                            </h1>
                            <p className="hero-subtitle">
                                Experience the perfect blend of comfort and productivity in our thoughtfully designed lounges.
                                Enjoy delicious food, cozy spaces, and seamless digital services.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 mt-8">
                                <button
                                    onClick={() => navigate('/menu')}
                                    className="btn btn-primary btn-lg"
                                >
                                    View Menu
                                </button>
                                <button
                                    onClick={() => navigate('/lounges')}
                                    className="btn btn-secondary btn-lg"
                                >
                                    Explore Lounges
                                </button>
                            </div>
                        </div>
                        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
                            <div className="relative">
                                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-xl border-4 border-accent-gold">
                                    <img
                                        src="https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
                                        alt="Cafeteria"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full overflow-hidden shadow-lg border-4 border-accent-gold">
                                    <img
                                        src="https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
                                        alt="Cafeteria"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section bg-secondary-dark">
                <div className="container mx-auto px-4">
                    <div className="section-title">
                        <h2>Why Choose Our Lounges?</h2>
                        <p>Experience the perfect combination of comfort, technology, and community</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="feature-box">
                            <div className="feature-icon">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3>Comfortable Spaces</h3>
                            <p>Relax in our thoughtfully designed lounges with ergonomic furniture and ambient lighting.</p>
                        </div>

                        <div className="feature-box">
                            <div className="feature-icon">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                </svg>
                            </div>
                            <h3>Delicious Menu</h3>
                            <p>Enjoy a variety of freshly prepared meals, snacks, and beverages to fuel your day.</p>
                        </div>

                        <div className="feature-box">
                            <div className="feature-icon">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3>Digital Services</h3>
                            <p>Seamlessly order food, book lounges, and manage your experience through our app.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Menu Categories Section */}
            <section className="section">
                <div className="container mx-auto px-4">
                    <div className="section-title">
                        <h2>Our Menu</h2>
                        <p>Discover our delicious offerings</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {menuCategories.map((category) => (
                            <div
                                key={category.id}
                                className="feature-box text-center cursor-pointer"
                                onClick={() => navigate('/menu')}
                            >
                                <div className="feature-icon mx-auto">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h6M3 9h18M3 15h18M3 21h18" />
                                    </svg>
                                </div>
                                <h3>{category.name}</h3>
                                <p className="text-accent">{category.items} items</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <button
                            onClick={() => navigate('/menu')}
                            className="btn btn-primary btn-lg"
                        >
                            View Full Menu
                        </button>
                    </div>
                </div>
            </section>

            {/* Lounges Section */}
            <section className="section bg-secondary-dark">
                <div className="container mx-auto px-4">
                    <div className="section-title">
                        <h2>Our Lounges</h2>
                        <p>Explore our comfortable and inspiring spaces</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {lounges.map((lounge) => (
                            <div
                                key={lounge.id}
                                className="card"
                            >
                                <div className="h-48 overflow-hidden rounded-lg mb-4">
                                    <img
                                        src={lounge.image}
                                        alt={lounge.name}
                                        className="w-full h-full object-cover transition duration-500 hover:scale-110"
                                    />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{lounge.name}</h3>
                                <p className="mb-4">{lounge.description}</p>
                                <button
                                    onClick={() => navigate('/lounges')}
                                    className="btn btn-secondary"
                                >
                                    Learn More
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <button
                            onClick={() => navigate('/lounges')}
                            className="btn btn-primary btn-lg"
                        >
                            View All Lounges
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default CafeteriaHome;