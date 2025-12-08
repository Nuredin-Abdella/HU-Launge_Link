import api from './api';
import { mockUsers, generateMockToken } from './mockData';

// Flag to use mock data when backend is unavailable
const USE_MOCK = true;

const authService = {
    register: async (userData) => {
        if (USE_MOCK) {
            // Check if email already exists
            const existingUser = mockUsers.find(u => u.email === userData.email);
            if (existingUser) {
                throw { response: { data: { message: 'Email already registered' } } };
            }

            const newUser = {
                id: mockUsers.length + 1,
                name: userData.name,
                email: userData.email,
                role: userData.role || 'student',
                student_id: userData.student_id,
                phone: userData.phone
            };
            mockUsers.push({ ...newUser, password: userData.password });

            const token = generateMockToken(newUser);
            return { access_token: token, user: newUser };
        }

        try {
            const response = await api.post('/register', userData);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    login: async (credentials) => {
        if (USE_MOCK) {
            const user = mockUsers.find(u => u.email === credentials.email && u.password === credentials.password);
            if (!user) {
                throw { response: { data: { message: 'Invalid email or password' } } };
            }

            const { password, ...userWithoutPassword } = user;
            const token = generateMockToken(userWithoutPassword);
            return { access_token: token, user: userWithoutPassword };
        }

        try {
            const response = await api.post('/login', credentials);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    logout: async () => {
        if (USE_MOCK) {
            return { message: 'Logged out successfully' };
        }

        try {
            const response = await api.post('/logout');
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    getAuthUser: async () => {
        if (USE_MOCK) {
            const userStr = localStorage.getItem('user');
            if (userStr) {
                return JSON.parse(userStr);
            }
            throw { response: { status: 401 } };
        }

        try {
            const response = await api.get('/user');
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};

export default authService;
