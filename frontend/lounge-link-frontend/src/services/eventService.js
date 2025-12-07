import api from './api';

const eventService = {
    // Get all events
    getAllEvents: async () => {
        try {
            const response = await api.get('/events');
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Get event by ID
    getEventById: async (id) => {
        try {
            const response = await api.get(`/events/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Create new event
    createEvent: async (eventData) => {
        try {
            const response = await api.post('/events', eventData);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Update event
    updateEvent: async (id, eventData) => {
        try {
            const response = await api.put(`/events/${id}`, eventData);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Delete event
    deleteEvent: async (id) => {
        try {
            const response = await api.delete(`/events/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    }
};

export default eventService;