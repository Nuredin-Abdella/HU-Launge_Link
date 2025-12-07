import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Show header on these pages (not on home page which has its own header)
    const showHeader = location.pathname !== '/' && (
        location.pathname.startsWith('/cafeteria') ||
        location.pathname.startsWith('/lounges') ||
        location.pathname.startsWith('/menu') ||
        location.pathname.startsWith('/order') ||
        location.pathname.startsWith('/contact') ||
        location.pathname.startsWith('/about')
    );

    if (!showHeader) {
        return null;
    }

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Lounges', path: '/lounges' },
        { name: 'Menu', path: '/menu' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black shadow-lg' : 'bg-black/90'
            }`}>
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <div
                        className="text-2xl text-amber-400 cursor-pointer italic"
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
                                className={`transition-colors duration-300 text-sm tracking-wide ${isActive(item.path)
                                        ? 'text-amber-400 border-b-2 border-amber-400 pb-1'
                                        : 'text-white hover:text-amber-400'
                                    }`}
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
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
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
                    <div className="md:hidden py-4 border-t border-gray-700">
                        <div className="flex flex-col space-y-3">
                            {navItems.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => {
                                        navigate(item.path);
                                        setIsMenuOpen(false);
                                    }}
                                    className={`text-left py-2 px-4 rounded transition-colors duration-300 ${isActive(item.path)
                                            ? 'bg-gray-800 text-amber-400'
                                            : 'text-white hover:bg-gray-800'
                                        }`}
                                >
                                    {item.name}
                                </button>
                            ))}
                            <button
                                onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
                                className="text-left py-2 px-4 text-white hover:bg-gray-800 rounded"
                            >
                                Login
                            </button>
                            <button
                                onClick={() => { navigate('/register'); setIsMenuOpen(false); }}
                                className="border border-amber-500 text-amber-500 px-4 py-2 rounded text-center mx-4"
                            >
                                Register
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
