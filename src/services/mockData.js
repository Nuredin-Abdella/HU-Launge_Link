// Mock data for demo purposes when backend is not available

export const mockUsers = [
    { id: 1, name: 'John Student', email: 'student@test.com', password: 'password123', role: 'student', student_id: 'STU001', phone: '+251911234567' },
    { id: 2, name: 'Jane Manager', email: 'manager@test.com', password: 'password123', role: 'manager', phone: '+251922345678' },
    { id: 3, name: 'Admin User', email: 'admin@test.com', password: 'password123', role: 'admin', phone: '+251933456789' },
];

export const mockLounges = [
    {
        id: 1,
        name: 'KT Lounge',
        description: 'A cozy space for studying and relaxation with comfortable seating, free WiFi, and a variety of snacks and beverages.',
        location: 'Building A, Floor 2',
        capacity: 30,
        is_available: true,
        amenities: ['WiFi', 'Power outlets', 'Whiteboards', 'Air conditioning', 'Snack bar'],
        services: ['Study rooms', 'Group tables', 'Quiet zones', 'Printing services'],
        menu: ['Coca-Cola', 'Fanta Orange', 'Sprite', 'Ethiopian Coffee', 'Hot Tea', 'Croissant', 'Sandwich'],
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
        manager_id: 2
    },
    {
        id: 2,
        name: 'KIRU Lounge',
        description: 'Modern lounge with collaborative workspaces, high-speed internet, and a full cafeteria serving fresh meals.',
        location: 'Building B, Floor 1',
        capacity: 25,
        is_available: true,
        amenities: ['High-speed WiFi', 'Video conferencing', 'Printing', 'Projector'],
        services: ['Meeting rooms', 'Presentation area', 'Coffee station', 'Lunch service'],
        menu: ['Fresh Orange Juice', 'Ethiopian Coffee', 'Injera with Wot', 'Pasta', 'Rice with Vegetables', 'Chocolate Cake'],
        image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=600&q=80',
        manager_id: 2
    },
    {
        id: 3,
        name: 'DEMBEL Lounge',
        description: 'Quiet study area perfect for focused individual work with comfortable seating and natural lighting.',
        location: 'Building C, Floor 3',
        capacity: 20,
        is_available: false,
        amenities: ['Silent zone', 'Individual desks', 'Reading lamps', 'Book corner'],
        services: ['Study pods', 'Research materials', 'Tutoring area'],
        menu: ['Sprite', 'Hot Tea', 'Croissant', 'Sandwich'],
        image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=600&q=80',
        manager_id: 2
    },
    {
        id: 4,
        name: 'ASUMA Lounge',
        description: 'Social hub with group discussion areas, presentation facilities, and a variety of food options.',
        location: 'Building A, Floor 1',
        capacity: 35,
        is_available: true,
        amenities: ['Group tables', 'Presentation screen', 'Sound system', 'Microphones'],
        services: ['Event hosting', 'Catering', 'Club meetings', 'Social gatherings'],
        menu: ['Coca-Cola', 'Fanta Orange', 'Fresh Orange Juice', 'Ethiopian Coffee', 'Injera with Wot', 'Pasta', 'Chocolate Cake'],
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
        manager_id: 2
    },
];

export const mockMenuItems = [
    // Soft Drinks
    { id: 1, name: 'Coca-Cola', description: 'Classic refreshing cola drink, served chilled.', price: 1.50, category: 'Soft Drinks', is_available: true, image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=600&q=80' },
    { id: 2, name: 'Fanta Orange', description: 'Sparkling orange flavored soft drink.', price: 1.50, category: 'Soft Drinks', is_available: true, image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=600&q=80' },
    { id: 3, name: 'Sprite', description: 'Crisp lemon-lime flavored soda.', price: 1.50, category: 'Soft Drinks', is_available: true, image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=600&q=80' },
    { id: 4, name: 'Fresh Orange Juice', description: 'Freshly squeezed orange juice.', price: 3.00, category: 'Soft Drinks', is_available: true, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80' },
    // Hot Drinks
    { id: 5, name: 'Ethiopian Coffee', description: 'Traditional Ethiopian coffee, freshly brewed.', price: 2.50, category: 'Hot Drinks', is_available: true, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80' },
    { id: 6, name: 'Hot Tea', description: 'Selection of black, green, or herbal tea.', price: 2.00, category: 'Hot Drinks', is_available: true, image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=600&q=80' },
    // Snacks
    { id: 7, name: 'Croissant', description: 'Buttery, flaky French pastry.', price: 2.75, category: 'Snacks', is_available: true, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' },
    { id: 8, name: 'Sandwich', description: 'Fresh sandwich with your choice of filling.', price: 4.50, category: 'Snacks', is_available: true, image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=600&q=80' },
    // Meals
    { id: 9, name: 'Injera with Wot', description: 'Traditional Ethiopian injera with spicy stew.', price: 8.50, category: 'Meals', is_available: true, image: 'https://images.unsplash.com/photo-1567982047351-76b6f93e38ee?auto=format&fit=crop&w=600&q=80' },
    { id: 10, name: 'Pasta', description: 'Italian pasta with tomato or cream sauce.', price: 7.00, category: 'Meals', is_available: true, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80' },
    { id: 11, name: 'Rice with Vegetables', description: 'Steamed rice with mixed vegetables.', price: 6.50, category: 'Meals', is_available: true, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80' },
    // Desserts
    { id: 12, name: 'Chocolate Cake', description: 'Rich chocolate cake with ganache.', price: 4.50, category: 'Desserts', is_available: true, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
];

export const mockBookings = [
    { id: 1, user_id: 1, lounge_id: 1, lounge_name: 'KT Lounge', start_time: '2024-12-10T09:00:00', end_time: '2024-12-10T11:00:00', status: 'approved', purpose: 'Study session' },
    { id: 2, user_id: 1, lounge_id: 2, lounge_name: 'KIRU Lounge', start_time: '2024-12-12T14:00:00', end_time: '2024-12-12T16:00:00', status: 'pending', purpose: 'Group project meeting' },
];

export const mockOrders = [
    {
        id: 1,
        user_id: 1,
        items: [{ menu_id: 1, quantity: 2 }, { menu_id: 7, quantity: 1 }],
        total: 5.75,
        status: 'completed',
        order_type: 'pickup',
        payment_method: 'cash',
        created_at: '2024-12-05T10:30:00'
    },
    {
        id: 2,
        user_id: 1,
        items: [{ menu_id: 9, quantity: 1 }],
        total: 8.50,
        status: 'preparing',
        order_type: 'delivery',
        payment_method: 'card',
        delivery_address: 'Building A, Room 205',
        special_instructions: 'Please call when you arrive',
        created_at: '2024-12-07T12:00:00'
    },
];

export const mockEvents = [
    { id: 1, title: 'Study Group Session', description: 'Weekly study group for CS students', lounge_id: 1, start_time: '2024-12-15T14:00:00', end_time: '2024-12-15T17:00:00', organizer: 'CS Department', max_attendees: 20 },
    { id: 2, title: 'Coffee & Code', description: 'Casual coding meetup', lounge_id: 2, start_time: '2024-12-18T10:00:00', end_time: '2024-12-18T12:00:00', organizer: 'Tech Club', max_attendees: 15 },
];

// Helper to generate mock token
export const generateMockToken = (user) => {
    return btoa(JSON.stringify({ userId: user.id, role: user.role, exp: Date.now() + 86400000 }));
};

// Helper to decode mock token
export const decodeMockToken = (token) => {
    try {
        return JSON.parse(atob(token));
    } catch {
        return null;
    }
};
