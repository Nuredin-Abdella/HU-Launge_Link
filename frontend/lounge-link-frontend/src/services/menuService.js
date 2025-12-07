import api from './api';
import { mockMenuItems } from './mockData';

const USE_MOCK = true;

const menuService = {
    getAllMenus: async () => {
        if (USE_MOCK) {
            return [...mockMenuItems];
        }
        try {
            const response = await api.get('/menus');
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    getMenuById: async (id) => {
        if (USE_MOCK) {
            const item = mockMenuItems.find(m => m.id === parseInt(id));
            if (!item) throw { message: 'Menu item not found' };
            return item;
        }
        try {
            const response = await api.get(`/menus/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    createMenu: async (menuData) => {
        if (USE_MOCK) {
            const newItem = { id: mockMenuItems.length + 1, ...menuData, is_available: true };
            mockMenuItems.push(newItem);
            return newItem;
        }
        try {
            const response = await api.post('/menus', menuData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    updateMenu: async (id, menuData) => {
        if (USE_MOCK) {
            const index = mockMenuItems.findIndex(m => m.id === parseInt(id));
            if (index === -1) throw { message: 'Menu item not found' };
            mockMenuItems[index] = { ...mockMenuItems[index], ...menuData };
            return mockMenuItems[index];
        }
        try {
            const response = await api.put(`/menus/${id}`, menuData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    deleteMenu: async (id) => {
        if (USE_MOCK) {
            const index = mockMenuItems.findIndex(m => m.id === parseInt(id));
            if (index === -1) throw { message: 'Menu item not found' };
            mockMenuItems.splice(index, 1);
            return { message: 'Menu item deleted' };
        }
        try {
            const response = await api.delete(`/menus/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },
};

export default menuService;
