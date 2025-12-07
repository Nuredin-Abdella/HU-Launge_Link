import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import loungeService from '../services/loungeService';
import bookingService from '../services/bookingService';
import orderService from '../services/orderService';

const StudentDashboard = () => {
    const [user, setUser] = useState(null);
    const [lounges, setLounges] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('lounges');
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [selectedLounge, setSelectedLounge] = useState(null);
    const [showLoungeDetails, setShowLoungeDetails] = useState(false);
    const [bookingForm, setBookingForm] = useState({ date: '', startTime: '', endTime: '', purpose: '' });
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                const userData = await authService.getAuthUser();
                setUser(userData);
                const loungesData = await loungeService.getAllLounges();
                setLounges(loungesData);
                const bookingsData = await bookingService.getUserBookings(userData.id);
                setBookings(bookingsData);
                const ordersData = await orderService.getUserOrders(userData.id);
                setOrders(ordersData);
            } catch (error) {
                navigate('/login');
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const handleBookLounge = (lounge) => {
        setSelectedLounge(lounge);
        setShowBookingModal(true);
    };

    const handleViewDetails = (lounge) => {
        setSelectedLounge(lounge);
        setShowLoungeDetails(true);
    };

    const submitBooking = async (e) => {
        e.preventDefault();
        try {
            const newBooking = await bookingService.createBooking({
                user_id: user.id,
                lounge_id: selectedLounge.id,
                start_time: `${bookingForm.date}T${bookingForm.startTime}:00`,
                end_time: `${bookingForm.date}T${bookingForm.endTime}:00`,
                purpose: bookingForm.purpose
            });
            setBookings([...bookings, newBooking]);
            setShowBookingModal(false);
            setBookingForm({ date: '', startTime: '', endTime: '', purpose: '' });
        } catch (error) {
            alert('Failed to create booking');
        }
    };

    if (loading) return <div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="text-amber-500">Loading...</div></div>;

    return (
        <div className="min-h-screen bg-gray-900">
            <header className="bg-black border-b border-gray-800">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl text-amber-400 italic cursor-pointer" onClick={() => navigate('/')} style={{ fontFamily: "'Brush Script MT', cursive" }}>LoungeLink</h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-400">Welcome, {user?.name}</span>
                        <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm">Logout</button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-6 py-8">
                <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
                    <h2 className="text-xl text-white mb-4">Student Dashboard</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div><span className="text-gray-400">Name:</span> <span className="text-white">{user?.name}</span></div>
                        <div><span className="text-gray-400">Email:</span> <span className="text-white">{user?.email}</span></div>
                        <div><span className="text-gray-400">Student ID:</span> <span className="text-white">{user?.student_id || 'N/A'}</span></div>
                        <div><span className="text-gray-400">Role:</span> <span className="text-amber-400 capitalize">{user?.role}</span></div>
                    </div>
                </div>

                <div className="flex space-x-4 mb-6">
                    {['lounges', 'bookings', 'orders'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 rounded-lg font-medium capitalize ${activeTab === tab ? 'bg-amber-500 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>
                            {tab === 'lounges' ? 'Lounges' : tab === 'bookings' ? 'My Bookings' : 'My Orders'}
                        </button>
                    ))}
                </div>

                {activeTab === 'lounges' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {lounges.map(lounge => (
                            <div key={lounge.id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                                <img src={lounge.image} alt={lounge.name} className="w-full h-40 object-cover" />
                                <div className="p-4">
                                    <h3 className="text-white text-lg font-medium mb-2">{lounge.name}</h3>
                                    <p className="text-gray-400 text-sm mb-3">{lounge.description}</p>
                                    <p className="text-gray-500 text-sm">📍 {lounge.location} | 👥 {lounge.capacity}</p>
                                    <div className="flex justify-between items-center mt-3 gap-2">
                                        <span className={`px-2 py-1 rounded text-xs ${lounge.is_available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {lounge.is_available ? 'Available' : 'Unavailable'}
                                        </span>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleViewDetails(lounge)}
                                                className="bg-gray-700 text-white px-3 py-2 rounded text-sm font-medium hover:bg-gray-600"
                                            >
                                                Details
                                            </button>
                                            <button
                                                onClick={() => handleBookLounge(lounge)}
                                                disabled={!lounge.is_available}
                                                className="bg-amber-500 text-black px-4 py-2 rounded text-sm font-medium hover:bg-amber-400 disabled:opacity-50"
                                            >
                                                Book
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'bookings' && (
                    <div className="space-y-4">
                        {bookings.length === 0 ? (
                            <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700"><p className="text-gray-400">No bookings yet.</p></div>
                        ) : bookings.map(booking => (
                            <div key={booking.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex justify-between items-center">
                                <div>
                                    <h3 className="text-white font-medium">{booking.lounge_name}</h3>
                                    <p className="text-gray-400 text-sm">{new Date(booking.start_time).toLocaleString()}</p>
                                    <p className="text-gray-500 text-sm">{booking.purpose}</p>
                                </div>
                                <span className={`px-3 py-1 rounded text-sm ${booking.status === 'approved' ? 'bg-green-500/20 text-green-400' : booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>{booking.status}</span>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div className="space-y-4">
                        {orders.length === 0 ? (
                            <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                                <p className="text-gray-400">No orders yet.</p>
                                <button onClick={() => navigate('/menu')} className="mt-4 bg-amber-500 text-black px-6 py-2 rounded font-medium hover:bg-amber-400">Browse Menu</button>
                            </div>
                        ) : orders.map(order => (
                            <div key={order.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-white font-medium text-lg">Order #{order.id}</h3>
                                        <p className="text-gray-500 text-sm">{new Date(order.created_at).toLocaleString()}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded text-sm ${order.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                        {order.status}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                    <div className="bg-gray-700 p-3 rounded">
                                        <p className="text-gray-500 text-xs uppercase">Order Type</p>
                                        <p className="text-white capitalize">{order.order_type}</p>
                                    </div>
                                    <div className="bg-gray-700 p-3 rounded">
                                        <p className="text-gray-500 text-xs uppercase">Payment Method</p>
                                        <p className="text-white capitalize">
                                            {order.payment_method === 'cash' ? 'Cash' :
                                                order.payment_method === 'card' ? 'Card' :
                                                    order.payment_method === 'mobile' ? 'Mobile' : 'Cash'}
                                        </p>
                                    </div>
                                    <div className="bg-gray-700 p-3 rounded">
                                        <p className="text-gray-500 text-xs uppercase">Total Amount</p>
                                        <p className="text-amber-400 font-bold">${order.total.toFixed(2)}</p>
                                    </div>
                                    <div className="bg-gray-700 p-3 rounded">
                                        <p className="text-gray-500 text-xs uppercase">Items</p>
                                        <p className="text-white">{order.items?.length || 0} items</p>
                                    </div>
                                </div>

                                {order.delivery_address && (
                                    <div className="bg-gray-700 p-3 rounded mb-4">
                                        <p className="text-gray-500 text-xs uppercase mb-1">Delivery Address</p>
                                        <p className="text-white text-sm">{order.delivery_address}</p>
                                    </div>
                                )}

                                {order.special_instructions && (
                                    <div className="bg-gray-700 p-3 rounded">
                                        <p className="text-gray-500 text-xs uppercase mb-1">Special Instructions</p>
                                        <p className="text-white text-sm">{order.special_instructions}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {showBookingModal && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-gray-900 rounded-lg p-6 w-full max-w-md border border-gray-700">
                        <h2 className="text-xl text-white mb-4">Book {selectedLounge?.name}</h2>
                        <form onSubmit={submitBooking} className="space-y-4">
                            <div><label className="block text-gray-400 text-sm mb-1">Date</label>
                                <input type="date" required value={bookingForm.date} onChange={e => setBookingForm({ ...bookingForm, date: e.target.value })} className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white focus:border-amber-500 focus:outline-none" /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-gray-400 text-sm mb-1">Start</label>
                                    <input type="time" required value={bookingForm.startTime} onChange={e => setBookingForm({ ...bookingForm, startTime: e.target.value })} className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white focus:border-amber-500 focus:outline-none" /></div>
                                <div><label className="block text-gray-400 text-sm mb-1">End</label>
                                    <input type="time" required value={bookingForm.endTime} onChange={e => setBookingForm({ ...bookingForm, endTime: e.target.value })} className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white focus:border-amber-500 focus:outline-none" /></div>
                            </div>
                            <div><label className="block text-gray-400 text-sm mb-1">Purpose</label>
                                <textarea required value={bookingForm.purpose} onChange={e => setBookingForm({ ...bookingForm, purpose: e.target.value })} className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white focus:border-amber-500 focus:outline-none" rows="3" /></div>
                            <div className="flex space-x-3">
                                <button type="button" onClick={() => setShowBookingModal(false)} className="flex-1 bg-gray-700 text-white py-3 rounded hover:bg-gray-600">Cancel</button>
                                <button type="submit" className="flex-1 bg-amber-500 text-black py-3 rounded font-medium hover:bg-amber-400">Book</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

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
                                    {selectedLounge.amenities?.map((amenity, idx) => (
                                        <span key={idx} className="bg-gray-800 px-3 py-1 rounded text-gray-300 text-sm">
                                            {amenity}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-amber-400 text-lg mb-3">Services</h3>
                                <div className="flex flex-wrap gap-2">
                                    {selectedLounge.services?.map((service, idx) => (
                                        <span key={idx} className="bg-gray-800 px-3 py-1 rounded text-gray-300 text-sm">
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-amber-400 text-lg mb-3">Available Menu & Drinks</h3>
                                <div className="bg-gray-800 p-4 rounded">
                                    {selectedLounge.menu && selectedLounge.menu.length > 0 ? (
                                        <ul className="space-y-2">
                                            {selectedLounge.menu.map((item, idx) => (
                                                <li key={idx} className="text-gray-300 flex items-center">
                                                    <span className="text-amber-500 mr-2">•</span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-gray-500">Menu information not available</p>
                                    )}
                                </div>
                            </div>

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
                                        handleBookLounge(selectedLounge);
                                    }}
                                    disabled={!selectedLounge.is_available}
                                    className="flex-1 bg-amber-500 text-black py-3 rounded font-medium hover:bg-amber-400 disabled:opacity-50"
                                >
                                    {selectedLounge.is_available ? 'Book Now' : 'Unavailable'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
