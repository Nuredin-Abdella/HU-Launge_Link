import api from './api';

const feedbackService = {
    // Get all feedback
    getAllFeedback: async () => {
        try {
            const response = await api.get('/feedback');
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Get feedback by ID
    getFeedbackById: async (id) => {
        try {
            const response = await api.get(`/feedback/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Create new feedback
    createFeedback: async (feedbackData) => {
        try {
            const response = await api.post('/feedback', feedbackData);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Update feedback
    updateFeedback: async (id, feedbackData) => {
        try {
            const response = await api.put(`/feedback/${id}`, feedbackData);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Delete feedback
    deleteFeedback: async (id) => {
        try {
            const response = await api.delete(`/feedback/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    }
};

export default feedbackService;