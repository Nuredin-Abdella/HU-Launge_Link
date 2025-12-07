import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const Home = () => {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Lounges', path: '/lounges' },
        { name: 'Menu', path: '/menu' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section with Background */}
            <section
                className="relative min-h-screen bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
                }}
            >
                {/* Navigation Header */}
                <header className="absolute top-0 left-0 right-0 z-50">
                    <div className="container mx-auto px-6 py-4">
                        <div className="flex justify-between items-center">
                            {/* Logo */}
                            <div
                                className="text-2xl font-serif italic text-white cursor-pointer"
                                onClick={() => navigate('/')}
                                style={{ fontFamily: "'Brush Script MT', cursive" }}
                            >
                                LoungeLink
                            </div>

                            {/* Desktop Navigation */}
                            <nav className="hidden md:flex items-center space-x-8">
                                {navItems.map((item) => (
                                    <button
                                        key={item.name}
                                        onClick={() => navigate(item.path)}
                                        className="text-white hover:text-amber-400 transition-colors duration-300 text-sm tracking-wide"
                                    >
                                        {item.name}
                                    </button>
                                ))}
                                <button
                                    onClick={() => navigate('/login')}
                                    className="text-white hover:text-amber-400 transition-colors duration-300 text-sm tracking-wide"
                                >
                                    Login
                                </button>
                                <button
                                    onClick={() => navigate('/register')}
                                    className="border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white px-4 py-2 rounded transition-all duration-300 text-sm"
                                >
                                    Register
                                </button>
                            </nav>

                            {/* Mobile Menu Button */}
                            <button
                                className="md:hidden text-white"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {isMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>

                        {/* Mobile Navigation */}
                        {isMenuOpen && (
                            <div className="md:hidden mt-4 pb-4 border-t border-white/20">
                                <div className="flex flex-col space-y-3 pt-4">
                                    {navItems.map((item) => (
                                        <button
                                            key={item.name}
                                            onClick={() => {
                                                navigate(item.path);
                                                setIsMenuOpen(false);
                                            }}
                                            className="text-white hover:text-amber-400 text-left py-2"
                                        >
                                            {item.name}
                                        </button>
                                    ))}
                                    <button
                                        onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
                                        className="text-white hover:text-amber-400 text-left py-2"
                                    >
                                        Login
                                    </button>
                                    <button
                                        onClick={() => { navigate('/register'); setIsMenuOpen(false); }}
                                        className="border border-amber-500 text-amber-500 px-4 py-2 rounded text-center"
                                    >
                                        Register
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </header>

                {/* Hero Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center px-4">
                        <p
                            className="text-amber-400 text-lg md:text-xl mb-4 italic"
                            style={{ fontFamily: "'Brush Script MT', cursive" }}
                        >
                            Best choice for student lounge management
                        </p>
                        <h1 className="text-white text-4xl md:text-6xl font-light mb-8 tracking-wide">
                            Welcome to LoungeLink
                        </h1>
                        <button
                            onClick={() => navigate('/lounges')}
                            className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-3 transition-all duration-300 tracking-wider"
                        >
                            Explore More
                        </button>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20 bg-gray-900">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-light text-white mb-4">About LoungeLink</h2>
                        <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
                    </div>
                    <p className="text-gray-300 text-center max-w-3xl mx-auto text-lg leading-relaxed">
                        LoungeLink is a modern web-based management system designed to digitalize and optimize
                        the student lounge experience at Haramaya University. We provide seamless booking,
                        real-time availability, and premium services for students.
                    </p>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-gray-800">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-light text-white mb-4">Our Services</h2>
                        <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="text-center p-6 bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors duration-300">
                            <div className="text-amber-500 text-4xl mb-4">
                                <i className="fas fa-couch"></i>
                            </div>
                            <h3 className="text-white text-xl mb-3">Lounge Booking</h3>
                            <p className="text-gray-400">Check availability and book lounges instantly with our real-time system.</p>
                        </div>

                        <div className="text-center p-6 bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors duration-300">
                            <div className="text-amber-500 text-4xl mb-4">
                                <i className="fas fa-utensils"></i>
                            </div>
                            <h3 className="text-white text-xl mb-3">Food & Beverages</h3>
                            <p className="text-gray-400">Order from our extensive menu of quality food and refreshments.</p>
                        </div>

                        <div className="text-center p-6 bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors duration-300">
                            <div className="text-amber-500 text-4xl mb-4">
                                <i className="fas fa-calendar-alt"></i>
                            </div>
                            <h3 className="text-white text-xl mb-3">Event Management</h3>
                            <p className="text-gray-400">Organize and manage events with ease using our platform.</p>
                        </div>

                        <div className="text-center p-6 bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors duration-300">
                            <div className="text-amber-500 text-4xl mb-4">
                                <i className="fas fa-chart-bar"></i>
                            </div>
                            <h3 className="text-white text-xl mb-3">Analytics</h3>
                            <p className="text-gray-400">Access comprehensive analytics and feedback dashboards.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
