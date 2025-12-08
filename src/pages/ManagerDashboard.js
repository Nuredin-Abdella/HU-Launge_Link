import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import loungeService from '../services/loungeService';
import bookingService from '../services/bookingService';
import menuService from '../services/menuService';

const ManagerDashboard = () => {
    const [user, setUser] = useState(null);
    const [lounges, setLounges] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('bookings');
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                const userData = await authService.getAuthUser();
                setUser(userData);
                const loungesData = await loungeService.getAllLounges();
                setLounges(loungesData);
                const bookingsData = await bookingService.getAllBookings();
                setBookings(bookingsData);
                const menuData = await menuService.getAllMenus();
                setMenuItems(menuData);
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

    const handleApproveBooking = async (id) => {
        try {
            await bookingService.approveBooking(id);
            setBookings(bookings.map(b => b.id === id ? { ...b, status: 'approved' } : b));
        } catch (error) {
            alert('Failed to approve booking');
        }
    };

    const handleRejectBooking = async (id) => {
        try {
            await bookingService.rejectBooking(id);
            setBookings(bookings.map(b => b.id === id ? { ...b, status: 'rejected' } : b));
        } catch (error) {
            alert('Failed to reject booking');
        }
    };

    const toggleLoungeAvailability = async (lounge) => {
        try {
            await loungeService.updateLounge(lounge.id, { is_available: !lounge.is_available });
            setLounges(lounges.map(l => l.id === lounge.id ? { ...l, is_available: !l.is_available } : l));
        } catch (error) {
            alert('Failed to update lounge');
        }
    };

    if (loading) return <div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="text-amber-500">Loading...</div></div>;

    const pendingBookings = bookings.filter(b => b.status === 'pending');

    return (
        <div className="min-h-screen bg-gray-900">
            <header className="bg-black border-b border-gray-800">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl text-amber-400 italic cursor-pointer" onClick={() => navigate('/')} style={{ fontFamily: "'Brush Script MT', cursive" }}>LoungeLink</h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-400">Manager: {user?.name}</span>
                        <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm">Logout</button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-6 py-8">
                <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
                    <h2 className="text-xl text-white mb-4">Manager Dashboard</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-3xl text-amber-400 font-bold">{lounges.length}</p>
                            <p className="text-gray-400 text-sm">Total Lounges</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-3xl text-yellow-400 font-bold">{pendingBookings.length}</p>
                            <p className="text-gray-400 text-sm">Pending Bookings</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-3xl text-green-400 font-bold">{bookings.filter(b => b.status === 'approved').length}</p>
                            <p className="text-gray-400 text-sm">Approved</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-3xl text-blue-400 font-bold">{menuItems.length}</p>
                            <p className="text-gray-400 text-sm">Menu Items</p>
                        </div>
                    </div>
                </div>

                <div className="flex space-x-4 mb-6">
                    {['bookings', 'lounges', 'menu'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 rounded-lg font-medium capitalize ${activeTab === tab ? 'bg-amber-500 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>
                            {tab === 'bookings' ? 'Manage Bookings' : tab === 'lounges' ? 'Manage Lounges' : 'Menu Items'}
                        </button>
                    ))}
                </div>

                {activeTab === 'bookings' && (
                    <div className="space-y-4">
                        <h3 className="text-white text-lg mb-4">Pending Bookings ({pendingBookings.length})</h3>
                        {pendingBookings.length === 0 ? (
                            <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700"><p className="text-gray-400">No pending bookings.</p></div>
                        ) : pendingBookings.map(booking => (
                            <div key={booking.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-white font-medium">{booking.lounge_name}</h3>
                                        <p className="text-gray-400 text-sm">{new Date(booking.start_time).toLocaleString()} - {new Date(booking.end_time).toLocaleTimeString()}</p>
                                        <p className="text-gray-500 text-sm">Purpose: {booking.purpose}</p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button onClick={() => handleApproveBooking(booking.id)} className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">Approve</button>
                                        <button onClick={() => handleRejectBooking(booking.id)} className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700">Reject</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <h3 className="text-white text-lg mt-8 mb-4">All Bookings</h3>
                        {bookings.map(booking => (
                            <div key={booking.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex justify-between items-center">
                                <div>
                                    <h3 className="text-white font-medium">{booking.lounge_name}</h3>
                                    <p className="text-gray-400 text-sm">{new Date(booking.start_time).toLocaleString()}</p>
                                </div>
                                <span className={`px-3 py-1 rounded text-sm ${booking.status === 'approved' ? 'bg-green-500/20 text-green-400' : booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>{booking.status}</span>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'lounges' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {lounges.map(lounge => (
                            <div key={lounge.id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                                <img src={lounge.image} alt={lounge.name} className="w-full h-40 object-cover" />
                                <div className="p-4">
                                    <h3 className="text-white text-lg font-medium mb-2">{lounge.name}</h3>
                                    <p className="text-gray-400 text-sm mb-3">{lounge.location}</p>
                                    <p className="text-gray-500 text-sm mb-3">Capacity: {lounge.capacity}</p>
                                    <div className="flex justify-between items-center">
                                        <span className={`px-2 py-1 rounded text-xs ${lounge.is_available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {lounge.is_available ? 'Available' : 'Unavailable'}
                                        </span>
                                        <button onClick={() => toggleLoungeAvailability(lounge)}
                                            className={`px-4 py-2 rounded text-sm font-medium ${lounge.is_available ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white`}>
                                            {lounge.is_available ? 'Disable' : 'Enable'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'menu' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {menuItems.map(item => (
                            <div key={item.id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                                <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
                                <div className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-white font-medium">{item.name}</h3>
                                        <span className="text-amber-400 font-bold">${item.price}</span>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-2">{item.description}</p>
                                    <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">{item.category}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManagerDashboard;
