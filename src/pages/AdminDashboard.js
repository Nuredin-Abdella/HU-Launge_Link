import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import loungeService from '../services/loungeService';
import bookingService from '../services/bookingService';
import menuService from '../services/menuService';
import { mockUsers } from '../services/mockData';

const AdminDashboard = () => {
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [lounges, setLounges] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                const userData = await authService.getAuthUser();
                setUser(userData);
                setUsers(mockUsers.map(u => ({ ...u, password: undefined })));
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

    if (loading) return <div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="text-amber-500">Loading...</div></div>;

    const stats = {
        totalUsers: users.length,
        students: users.filter(u => u.role === 'student').length,
        managers: users.filter(u => u.role === 'manager').length,
        admins: users.filter(u => u.role === 'admin').length,
        totalLounges: lounges.length,
        availableLounges: lounges.filter(l => l.is_available).length,
        totalBookings: bookings.length,
        pendingBookings: bookings.filter(b => b.status === 'pending').length,
        approvedBookings: bookings.filter(b => b.status === 'approved').length,
    };

    return (
        <div className="min-h-screen bg-gray-900">
            <header className="bg-black border-b border-gray-800">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl text-amber-400 italic cursor-pointer" onClick={() => navigate('/')} style={{ fontFamily: "'Brush Script MT', cursive" }}>LoungeLink</h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-400">Admin: {user?.name}</span>
                        <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm">Logout</button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-6 py-8">
                <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
                    <h2 className="text-xl text-white mb-4">Admin Dashboard</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-2xl text-amber-400 font-bold">{stats.totalUsers}</p>
                            <p className="text-gray-400 text-xs">Total Users</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-2xl text-blue-400 font-bold">{stats.students}</p>
                            <p className="text-gray-400 text-xs">Students</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-2xl text-purple-400 font-bold">{stats.managers}</p>
                            <p className="text-gray-400 text-xs">Managers</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-2xl text-green-400 font-bold">{stats.totalLounges}</p>
                            <p className="text-gray-400 text-xs">Lounges</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-2xl text-yellow-400 font-bold">{stats.pendingBookings}</p>
                            <p className="text-gray-400 text-xs">Pending</p>
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4 text-center">
                            <p className="text-2xl text-cyan-400 font-bold">{stats.totalBookings}</p>
                            <p className="text-gray-400 text-xs">Bookings</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                    {['overview', 'users', 'lounges', 'bookings', 'menu'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-lg font-medium capitalize text-sm ${activeTab === tab ? 'bg-amber-500 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>
                            {tab}
                        </button>
                    ))}
                </div>

                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                            <h3 className="text-white text-lg mb-4">Recent Bookings</h3>
                            {bookings.slice(0, 5).map(booking => (
                                <div key={booking.id} className="flex justify-between items-center py-2 border-b border-gray-700 last:border-0">
                                    <span className="text-gray-300">{booking.lounge_name}</span>
                                    <span className={`px-2 py-1 rounded text-xs ${booking.status === 'approved' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{booking.status}</span>
                                </div>
                            ))}
                        </div>
                        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                            <h3 className="text-white text-lg mb-4">Lounge Status</h3>
                            {lounges.map(lounge => (
                                <div key={lounge.id} className="flex justify-between items-center py-2 border-b border-gray-700 last:border-0">
                                    <span className="text-gray-300">{lounge.name}</span>
                                    <span className={`px-2 py-1 rounded text-xs ${lounge.is_available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{lounge.is_available ? 'Open' : 'Closed'}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gray-700">
                                <tr>
                                    <th className="px-4 py-3 text-left text-gray-300 text-sm">ID</th>
                                    <th className="px-4 py-3 text-left text-gray-300 text-sm">Name</th>
                                    <th className="px-4 py-3 text-left text-gray-300 text-sm">Email</th>
                                    <th className="px-4 py-3 text-left text-gray-300 text-sm">Role</th>
                                    <th className="px-4 py-3 text-left text-gray-300 text-sm">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id} className="border-t border-gray-700">
                                        <td className="px-4 py-3 text-gray-400">{u.id}</td>
                                        <td className="px-4 py-3 text-white">{u.name}</td>
                                        <td className="px-4 py-3 text-gray-400">{u.email}</td>
                                        <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs ${u.role === 'admin' ? 'bg-red-500/20 text-red-400' : u.role === 'manager' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}>{u.role}</span></td>
                                        <td className="px-4 py-3">
                                            <button
                                                onClick={() => alert(`Edit user: ${u.name}\nEmail: ${u.email}\nRole: ${u.role}`)}
                                                className="text-amber-400 hover:text-amber-300 text-sm"
                                            >
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'lounges' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {lounges.map(lounge => (
                            <div key={lounge.id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                                <img src={lounge.image} alt={lounge.name} className="w-full h-40 object-cover" />
                                <div className="p-4">
                                    <h3 className="text-white font-medium mb-2">{lounge.name}</h3>
                                    <p className="text-gray-400 text-sm">{lounge.location}</p>
                                    <p className="text-gray-500 text-sm">Capacity: {lounge.capacity}</p>
                                    <div className="mt-3 flex justify-between items-center">
                                        <span className={`px-2 py-1 rounded text-xs ${lounge.is_available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{lounge.is_available ? 'Available' : 'Unavailable'}</span>
                                        <button
                                            onClick={() => alert(`Edit lounge: ${lounge.name}\nLocation: ${lounge.location}\nCapacity: ${lounge.capacity}`)}
                                            className="text-amber-400 hover:text-amber-300 text-sm"
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'bookings' && (
                    <div className="space-y-4">
                        {bookings.map(booking => (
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

                {activeTab === 'menu' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {menuItems.map(item => (
                            <div key={item.id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                                <img src={item.image} alt={item.name} className="w-full h-32 object-cover" />
                                <div className="p-4">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-white font-medium">{item.name}</h3>
                                        <span className="text-amber-400">${item.price}</span>
                                    </div>
                                    <span className="text-xs text-gray-500">{item.category}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
