import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import menuService from '../services/menuService';

const Menu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMenuItems = async () => {
            try {
                const menuData = await menuService.getAllMenus();
                setMenuItems(menuData);
                setError(null);
            } catch (error) {
                console.error('Failed to fetch menu items:', error);
                setError('Failed to load menu items. Showing sample data.');
                setMenuItems([
                    { id: 1, name: 'Espresso', description: 'Strong and rich coffee made by forcing steam through ground coffee beans.', price: '3.50', category: 'Drinks', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                    { id: 2, name: 'Cappuccino', description: 'Espresso with steamed milk foam, topped with cocoa powder.', price: '4.25', category: 'Drinks', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                    { id: 3, name: 'Croissant', description: 'Buttery, flaky pastry with a light, delicate texture.', price: '2.75', category: 'Snacks', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                    { id: 4, name: 'Caesar Salad', description: 'Fresh romaine lettuce with Caesar dressing, croutons, and parmesan.', price: '8.50', category: 'Meals', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                    { id: 5, name: 'Chocolate Cake', description: 'Rich and moist chocolate cake with chocolate ganache frosting.', price: '5.75', category: 'Desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                    { id: 6, name: 'Sandwich Combo', description: 'Choice of sandwich with chips and a drink.', price: '9.25', category: 'Meals', image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchMenuItems();
    }, []);

    const categories = ['All', ...new Set(menuItems.map(item => item.category))];

    const filteredMenuItems = menuItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const addToCart = (item) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
            let newCart;
            if (existingItem) {
                newCart = prevCart.map(cartItem =>
                    cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
                );
            } else {
                newCart = [...prevCart, { ...item, quantity: 1 }];
            }
            localStorage.setItem('cart', JSON.stringify(newCart));
            return newCart;
        });
    };

    const removeFromCart = (itemId) => {
        setCart(prevCart => {
            const newCart = prevCart.filter(item => item.id !== itemId);
            localStorage.setItem('cart', JSON.stringify(newCart));
            return newCart;
        });
    };

    const updateQuantity = (itemId, quantity) => {
        if (quantity < 1) { removeFromCart(itemId); return; }
        setCart(prevCart => {
            const newCart = prevCart.map(item => item.id === itemId ? { ...item, quantity } : item);
            localStorage.setItem('cart', JSON.stringify(newCart));
            return newCart;
        });
    };

    const cartTotal = cart.reduce((total, item) => total + (parseFloat(item.price) || 0) * item.quantity, 0);
    const formatPrice = (price) => (parseFloat(price) || 0).toFixed(2);

    return (
        <div className="min-h-screen flex flex-col bg-gray-900">
            <Header />

            {/* Hero Section */}
            <div
                className="pt-32 pb-20 bg-cover bg-center relative"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
                }}
            >
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-light text-white mb-4">Our Menu</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Discover our carefully curated selection of delicious food and beverages.
                    </p>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="py-8 bg-gray-800">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="flex-grow w-full md:w-auto">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search menu..."
                                    className="w-full py-4 px-6 pr-12 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`whitespace-nowrap px-4 py-2 rounded text-sm uppercase tracking-wider transition-all ${selectedCategory === category
                                        ? 'bg-amber-500 text-black'
                                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {error && (
                <div className="container mx-auto px-6 py-4">
                    <div className="bg-amber-500/20 border border-amber-500 text-amber-400 p-4 rounded-lg">{error}</div>
                </div>
            )}

            {/* Menu Grid */}
            <div className="py-16 flex-grow bg-gray-900">
                <div className="container mx-auto px-6">
                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-gray-400 mt-4">Loading menu...</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-light text-white">
                                    {selectedCategory === 'All' ? 'All Items' : selectedCategory}
                                    <span className="text-gray-500 text-lg ml-2">({filteredMenuItems.length})</span>
                                </h2>
                            </div>

                            {filteredMenuItems.length === 0 ? (
                                <div className="text-center py-12">
                                    <p className="text-gray-400">No items found.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {filteredMenuItems.map((item) => (
                                        <div key={item.id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-amber-500/50 transition-all duration-300">
                                            <div className="h-48 overflow-hidden">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                                            </div>
                                            <div className="p-6">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="text-xl font-medium text-white">{item.name}</h3>
                                                    <span className="text-amber-500 font-semibold">${formatPrice(item.price)}</span>
                                                </div>
                                                <p className="text-gray-400 text-sm mb-4">{item.description}</p>
                                                <div className="flex justify-between items-center">
                                                    <span className="px-3 py-1 bg-gray-700 text-gray-300 rounded text-xs uppercase tracking-wider">{item.category}</span>
                                                    <button
                                                        onClick={() => addToCart(item)}
                                                        className="bg-transparent border border-amber-500 text-amber-500 py-2 px-4 rounded hover:bg-amber-500 hover:text-black transition-all duration-300 text-sm"
                                                    >
                                                        Add to Cart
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

            {/* Cart Sidebar */}
            {showCart && (
                <div className="fixed inset-0 bg-black/70 z-50 flex justify-end">
                    <div className="bg-gray-900 w-full max-w-md h-full overflow-y-auto border-l border-gray-700">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-light text-white">Your Order</h2>
                                <button onClick={() => setShowCart(false)} className="text-gray-400 hover:text-white">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {cart.length === 0 ? (
                                <p className="text-gray-400 text-center py-8">Your cart is empty</p>
                            ) : (
                                <>
                                    <div className="space-y-4 mb-6">
                                        {cart.map(item => (
                                            <div key={item.id} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                                                <div>
                                                    <h3 className="font-medium text-white">{item.name}</h3>
                                                    <p className="text-amber-500">${formatPrice(item.price)}</p>
                                                </div>
                                                <div className="flex items-center">
                                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded bg-gray-700 text-white flex items-center justify-center">-</button>
                                                    <span className="mx-3 text-white">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded bg-gray-700 text-white flex items-center justify-center">+</button>
                                                    <button onClick={() => removeFromCart(item.id)} className="ml-4 text-red-500 hover:text-red-400">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="border-t border-gray-700 pt-4 mb-6">
                                        <div className="flex justify-between text-lg">
                                            <span className="text-gray-400">Total:</span>
                                            <span className="text-amber-500 font-semibold">${cartTotal.toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => { setShowCart(false); window.location.href = '/order'; }} className="w-full bg-amber-500 text-black py-3 rounded font-medium hover:bg-amber-400 transition-colors">
                                        Proceed to Checkout
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Floating Cart Button */}
            {cart.length > 0 && (
                <button
                    onClick={() => setShowCart(true)}
                    className="fixed bottom-6 right-6 bg-amber-500 text-black rounded-full p-4 shadow-lg hover:bg-amber-400 transition-colors z-40"
                >
                    <div className="flex items-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span className="ml-2 font-semibold">{cart.length}</span>
                    </div>
                </button>
            )}

            <Footer />
        </div>
    );
};

export default Menu;
