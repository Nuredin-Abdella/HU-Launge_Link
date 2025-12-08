import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});

        try {
            const response = await authService.login(formData);
            localStorage.setItem('token', response.access_token);
            localStorage.setItem('user', JSON.stringify(response.user));

            // Redirect based on role
            const role = response.user.role;
            if (role === 'admin') {
                navigate('/admin');
            } else if (role === 'manager') {
                navigate('/manager');
            } else {
                navigate('/student');
            }
        } catch (error) {
            setErrors({ general: error.response?.data?.message || 'Login failed. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center py-12 px-4 bg-cover bg-center"
            style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
            }}
        >
            <div className="absolute top-0 left-0 right-0">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-center py-6">
                        <div
                            className="text-2xl text-amber-400 cursor-pointer italic"
                            onClick={() => navigate('/')}
                            style={{ fontFamily: "'Brush Script MT', cursive" }}
                        >
                            LoungeLink
                        </div>
                        <div className="flex space-x-6">
                            <button onClick={() => navigate('/')} className="text-gray-300 hover:text-amber-400 transition-colors text-sm">Home</button>
                            <button onClick={() => navigate('/register')} className="text-gray-300 hover:text-amber-400 transition-colors text-sm">Register</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-md w-full">
                <div className="bg-gray-900/90 backdrop-blur-sm rounded-lg p-8 border border-gray-700">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-light text-white mb-2">Welcome Back</h2>
                        <p className="text-gray-400">Sign in to your account</p>
                    </div>

                    {/* Demo Credentials */}
                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-6">
                        <p className="text-amber-400 text-sm font-medium mb-2">Demo Credentials:</p>
                        <p className="text-gray-400 text-xs">Student: student@test.com / password123</p>
                        <p className="text-gray-400 text-xs">Manager: manager@test.com / password123</p>
                        <p className="text-gray-400 text-xs">Admin: admin@test.com / password123</p>
                    </div>

                    {errors.general && (
                        <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded mb-6">
                            {errors.general}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Email</label>
                            <input
                                name="email"
                                type="email"
                                required
                                className="w-full p-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Password</label>
                            <input
                                name="password"
                                type="password"
                                required
                                className="w-full p-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-amber-500 text-black py-4 rounded font-medium hover:bg-amber-400 transition-colors uppercase tracking-wider disabled:opacity-50"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-400">
                            Don't have an account?{' '}
                            <button onClick={() => navigate('/register')} className="text-amber-500 hover:text-amber-400 transition-colors">
                                Register
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
