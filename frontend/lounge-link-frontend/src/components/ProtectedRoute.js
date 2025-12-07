import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const [loading, setLoading] = useState(true);
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [userRole, setUserRole] = useState(null);

    useEffect(() => {
        const checkAuth = () => {
            const token = localStorage.getItem('token');
            const userStr = localStorage.getItem('user');

            if (!token || !userStr) {
                setIsAuthorized(false);
                setLoading(false);
                return;
            }

            try {
                const user = JSON.parse(userStr);
                const role = user?.role;
                setUserRole(role);
                setIsAuthorized(allowedRoles.includes(role));
            } catch (error) {
                setIsAuthorized(false);
            }
            setLoading(false);
        };

        checkAuth();
    }, [allowedRoles]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="text-amber-500 text-xl">Checking authentication...</div>
            </div>
        );
    }

    if (!isAuthorized) {
        if (userRole) {
            // Redirect to appropriate dashboard based on role
            if (userRole === 'student') return <Navigate to="/student" replace />;
            if (userRole === 'manager') return <Navigate to="/manager" replace />;
            if (userRole === 'admin') return <Navigate to="/admin" replace />;
        }
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
