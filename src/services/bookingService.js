import api from './api';
import { mockBookings, mockLounges } from './mockData';

const USE_MOCK = true;

const bookingService = {
    getAllBookings: async () => {
        if (USE_MOCK) {
            return [...mockBookings];
        }
        try {
            const response = await api.get('/bookings');
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    getBookingById: async (id) => {
        if (USE_MOCK) {
            const booking = mockBookings.find(b => b.id === parseInt(id));
            if (!booking) throw { message: 'Booking not found' };
            return booking;
        }
        try {
            const response = await api.get(`/bookings/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    createBooking: async (bookingData) => {
        if (USE_MOCK) {
            const lounge = mockLounges.find(l => l.id === parseInt(bookingData.lounge_id));
            const newBooking = {
                id: mockBookings.length + 1,
                ...bookingData,
                lounge_name: lounge?.name || 'Unknown Lounge',
                status: 'pending',
                created_at: new Date().toISOString()
            };
            mockBookings.push(newBooking);
            return newBooking;
        }
        try {
            const response = await api.post('/bookings', bookingData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    updateBooking: async (id, bookingData) => {
        if (USE_MOCK) {
            const index = mockBookings.findIndex(b => b.id === parseInt(id));
            if (index === -1) throw { message: 'Booking not found' };
            mockBookings[index] = { ...mockBookings[index], ...bookingData };
            return mockBookings[index];
        }
        try {
            const response = await api.put(`/bookings/${id}`, bookingData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    deleteBooking: async (id) => {
        if (USE_MOCK) {
            const index = mockBookings.findIndex(b => b.id === parseInt(id));
            if (index === -1) throw { message: 'Booking not found' };
            mockBookings.splice(index, 1);
            return { message: 'Booking deleted' };
        }
        try {
            const response = await api.delete(`/bookings/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    getUserBookings: async (userId) => {
        if (USE_MOCK) {
            return mockBookings.filter(b => b.user_id === userId);
        }
        try {
            const response = await api.get('/bookings');
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    approveBooking: async (id) => {
        if (USE_MOCK) {
            const index = mockBookings.findIndex(b => b.id === parseInt(id));
            if (index === -1) throw { message: 'Booking not found' };
            mockBookings[index].status = 'approved';
            return mockBookings[index];
        }
        try {
            const response = await api.put(`/bookings/${id}`, { status: 'approved' });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    rejectBooking: async (id) => {
        if (USE_MOCK) {
            const index = mockBookings.findIndex(b => b.id === parseInt(id));
            if (index === -1) throw { message: 'Booking not found' };
            mockBookings[index].status = 'rejected';
            return mockBookings[index];
        }
        try {
            const response = await api.put(`/bookings/${id}`, { status: 'rejected' });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    }
};

export default bookingService;
