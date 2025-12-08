import React from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const DashboardLayout = ({ user, title, children }) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await authService.logout();
            localStorage.removeItem('token');
            navigate('/login');
        } catch (error) {
            console.error('Logout failed:', error);
            // Even if the API call fails, remove the token and redirect
            localStorage.removeItem('token');
            navigate('/login');
        }
    };

    return (
        <div className="container dashboard-container">
            <div className="dashboard-header">
                <h1 className="dashboard-title">{title}</h1>
                <button
                    onClick={handleLogout}
                    className="btn btn-danger"
                >
                    Logout
                </button>
            </div>

            {user && (
                <div className="user-info-card">
                    <h3 className="user-info-title">User Information</h3>
                    <div className="grid grid-cols-1 grid-cols-md-2 grid-gap-3">
                        <div className="user-info-item">
                            <span className="user-info-label">Name:</span> {user.name}
                        </div>
                        <div className="user-info-item">
                            <span className="user-info-label">Email:</span> {user.email}
                        </div>
                        <div className="user-info-item">
                            <span className="user-info-label">Role:</span> {user.role}
                        </div>
                        {user.student_id && (
                            <div className="user-info-item">
                                <span className="user-info-label">Student ID:</span> {user.student_id}
                            </div>
                        )}
                        {user.phone && (
                            <div className="user-info-item">
                                <span className="user-info-label">Phone:</span> {user.phone}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {children}
        </div>
    );
};

export default DashboardLayout;