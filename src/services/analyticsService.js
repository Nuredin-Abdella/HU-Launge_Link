import api from './api';

const analyticsService = {
    // Get user statistics
    getUserStats: async () => {
        try {
            // In a real application, this would call a specific endpoint
            // For now, we'll simulate the data
            const users = await api.get('/users');
            const stats = {
                totalUsers: users.data.length,
                students: users.data.filter(user => user.role === 'student').length,
                managers: users.data.filter(user => user.role === 'manager').length,
                admins: users.data.filter(user => user.role === 'admin').length
            };
            return stats;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Get lounge statistics
    getLoungeStats: async () => {
        try {
            // In a real application, this would call a specific endpoint
            // For now, we'll simulate the data
            const lounges = await api.get('/lounges');
            const stats = {
                totalLounges: lounges.data.length,
                availableLounges: lounges.data.filter(lounge => lounge.is_available).length,
                unavailableLounges: lounges.data.filter(lounge => !lounge.is_available).length
            };
            return stats;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Get booking statistics
    getBookingStats: async () => {
        try {
            // In a real application, this would call a specific endpoint
            // For now, we'll simulate the data
            const bookings = await api.get('/bookings');
            const stats = {
                totalBookings: bookings.data.length,
                pendingBookings: bookings.data.filter(booking => booking.status === 'pending').length,
                approvedBookings: bookings.data.filter(booking => booking.status === 'approved').length,
                completedBookings: bookings.data.filter(booking => booking.status === 'completed').length
            };
            return stats;
        } catch (error) {
            throw error.response.data;
        }
    }
};

export default analyticsService;