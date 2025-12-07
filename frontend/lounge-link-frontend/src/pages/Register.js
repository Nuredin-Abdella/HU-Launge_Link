import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'student',
        student_id: '',
        phone: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});

        if (formData.password !== formData.password_confirmation) {
            setErrors({ password_confirmation: 'Passwords do not match' });
            setLoading(false);
            return;
        }

        try {
            const response = await authService.register(formData);
            localStorage.setItem('token', response.access_token);
            localStorage.setItem('user', JSON.stringify(response.user));

            const role = response.user.role;
            if (role === 'admin') {
                navigate('/admin');
            } else if (role === 'manager') {
                navigate('/manager');
            } else {
                navigate('/student');
            }
        } catch (error) {
            if (error.response?.data?.errors) {
                const validationErrors = {};
                Object.entries(error.response.data.errors).forEach(([field, messages]) => {
                    validationErrors[field] = Array.isArray(messages) ? messages[0] : messages;
                });
                setErrors(validationErrors);
            } else {
                setErrors({ general: error.response?.data?.message || 'Registration failed. Please try again.' });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center py-12 px-4 bg-cover bg-center"
            style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
            }}
        >
            {/* Header */}
            <div className="absolute top-0 left-0 right-0">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-center py-6">
                        <Link to="/" className="text-2xl text-amber-400 italic" style={{ fontFamily: "'Brush Script MT', cursive" }}>
                            LoungeLink
                        </Link>
                        <div className="flex space-x-6">
                            <Link to="/" className="text-gray-300 hover:text-amber-400 transition-colors text-sm">Home</Link>
                            <Link to="/login" className="text-gray-300 hover:text-amber-400 transition-colors text-sm">Login</Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-2xl w-full mt-16">
                <div className="bg-gray-900/90 backdrop-blur-sm rounded-lg p-8 border border-gray-700">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-light text-white mb-2">Create Account</h2>
                        <p className="text-gray-400">Join LoungeLink today</p>
                    </div>

                    {errors.general && (
                        <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded mb-6">
                            {errors.general}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left Column */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Full Name</label>
                                    <input
                                        name="name"
                                        type="text"
                                        required
                                        className="w-full p-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                    {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Email</label>
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        className="w-full p-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                        placeholder="john@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                                </div>

                                <div>
                                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Password</label>
                                    <input
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        minLength="8"
                                        className="w-full p-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                    {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
                                </div>

                                <div>
                                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Confirm Password</label>
                                    <input
                                        name="password_confirmation"
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        className="w-full p-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                        placeholder="••••••••"
                                        value={formData.password_confirmation}
                                        onChange={handleChange}
                                    />
                                    {errors.password_confirmation && <p className="text-red-400 text-sm mt-1">{errors.password_confirmation}</p>}
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Role</label>
                                    <div className="space-y-3">
                                        <button
                                            type="button"
                                            onClick={() => handleChange({ target: { name: 'role', value: 'student' } })}
                                            className={`w-full p-4 border rounded text-left transition-all ${formData.role === 'student'
                                                ? 'border-amber-500 bg-amber-500/10'
                                                : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                                                }`}
                                        >
                                            <span className={formData.role === 'student' ? 'text-amber-400' : 'text-white'}>Student</span>
                                            <p className="text-gray-500 text-sm mt-1">Access to view and book lounges</p>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleChange({ target: { name: 'role', value: 'manager' } })}
                                            className={`w-full p-4 border rounded text-left transition-all ${formData.role === 'manager'
                                                ? 'border-amber-500 bg-amber-500/10'
                                                : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                                                }`}
                                        >
                                            <span className={formData.role === 'manager' ? 'text-amber-400' : 'text-white'}>Staff Member</span>
                                        </button>
                                    </div>
                                </div>

                                {formData.role === 'student' && (
                                    <div>
                                        <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Student ID</label>
                                        <input
                                            name="student_id"
                                            type="text"
                                            required
                                            className="w-full p-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                            placeholder="e.g., A12345"
                                            value={formData.student_id}
                                            onChange={handleChange}
                                        />
                                        {errors.student_id && <p className="text-red-400 text-sm mt-1">{errors.student_id}</p>}
                                    </div>
                                )}

                                <div>
                                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Phone (Optional)</label>
                                    <input
                                        name="phone"
                                        type="tel"
                                        className="w-full p-4 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                        placeholder="+251 91 234 5678"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id="showPassword"
                                        checked={showPassword}
                                        onChange={() => setShowPassword(!showPassword)}
                                        className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-amber-500 focus:ring-amber-500"
                                    />
                                    <label htmlFor="showPassword" className="ml-2 text-gray-400 text-sm">Show passwords</label>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-amber-500 text-black py-4 rounded font-medium hover:bg-amber-400 transition-colors uppercase tracking-wider disabled:opacity-50"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-400">
                            Already have an account?{' '}
                            <Link to="/login" className="text-amber-500 hover:text-amber-400 transition-colors">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>

                <p className="text-center text-gray-500 text-sm mt-6">
                    By creating an account, you agree to our Terms of Service and Privacy Policy.
                </p>
            </div>
        </div>
    );
};

export default Register;
