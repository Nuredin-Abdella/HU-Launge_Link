import api from './api';
import { mockLounges } from './mockData';

const USE_MOCK = true;

const loungeService = {
    getAllLounges: async () => {
        if (USE_MOCK) {
            return [...mockLounges];
        }
        try {
            const response = await api.get('/lounges');
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    getLoungeById: async (id) => {
        if (USE_MOCK) {
            const lounge = mockLounges.find(l => l.id === parseInt(id));
            if (!lounge) throw { message: 'Lounge not found' };
            return lounge;
        }
        try {
            const response = await api.get(`/lounges/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    createLounge: async (loungeData) => {
        if (USE_MOCK) {
            const newLounge = { id: mockLounges.length + 1, ...loungeData, is_available: true };
            mockLounges.push(newLounge);
            return newLounge;
        }
        try {
            const response = await api.post('/lounges', loungeData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    updateLounge: async (id, loungeData) => {
        if (USE_MOCK) {
            const index = mockLounges.findIndex(l => l.id === parseInt(id));
            if (index === -1) throw { message: 'Lounge not found' };
            mockLounges[index] = { ...mockLounges[index], ...loungeData };
            return mockLounges[index];
        }
        try {
            const response = await api.put(`/lounges/${id}`, loungeData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    deleteLounge: async (id) => {
        if (USE_MOCK) {
            const index = mockLounges.findIndex(l => l.id === parseInt(id));
            if (index === -1) throw { message: 'Lounge not found' };
            mockLounges.splice(index, 1);
            return { message: 'Lounge deleted' };
        }
        try {
            const response = await api.delete(`/lounges/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },
};

export default loungeService;
