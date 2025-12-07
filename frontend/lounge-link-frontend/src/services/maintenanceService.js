import api from './api';

const maintenanceService = {
    // Get all maintenance requests
    getAllRequests: async () => {
        try {
            const response = await api.get('/maintenance-requests');
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Get maintenance request by ID
    getRequestById: async (id) => {
        try {
            const response = await api.get(`/maintenance-requests/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Create new maintenance request
    createRequest: async (requestData) => {
        try {
            const response = await api.post('/maintenance-requests', requestData);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Update maintenance request
    updateRequest: async (id, requestData) => {
        try {
            const response = await api.put(`/maintenance-requests/${id}`, requestData);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    },

    // Delete maintenance request
    deleteRequest: async (id) => {
        try {
            const response = await api.delete(`/maintenance-requests/${id}`);
            return response.data;
        } catch (error) {
            throw error.response.data;
        }
    }
};

export default maintenanceService;