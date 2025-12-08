import { mockOrders, mockMenuItems } from './mockData';

const USE_MOCK = true;

let orders = [...mockOrders];

const orderService = {
    getAllOrders: async () => {
        return [...orders];
    },

    getUserOrders: async (userId) => {
        return orders.filter(o => o.user_id === userId);
    },

    getOrderById: async (id) => {
        const order = orders.find(o => o.id === parseInt(id));
        if (!order) throw { message: 'Order not found' };
        return order;
    },

    createOrder: async (orderData) => {
        const newOrder = {
            id: orders.length + 1,
            ...orderData,
            status: 'pending',
            created_at: new Date().toISOString()
        };
        orders.push(newOrder);
        return newOrder;
    },

    updateOrderStatus: async (id, status) => {
        const index = orders.findIndex(o => o.id === parseInt(id));
        if (index === -1) throw { message: 'Order not found' };
        orders[index].status = status;
        return orders[index];
    },

    cancelOrder: async (id) => {
        const index = orders.findIndex(o => o.id === parseInt(id));
        if (index === -1) throw { message: 'Order not found' };
        orders[index].status = 'cancelled';
        return orders[index];
    }
};

export default orderService;
