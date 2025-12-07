module.exports = (sequelize, DataTypes) => {
    const Order = sequelize.define('Order', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        status: {
            type: DataTypes.ENUM('pending', 'preparing', 'ready', 'delivered', 'cancelled'),
            defaultValue: 'pending',
        },
        totalAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        deliveryLocation: {
            type: DataTypes.STRING,
        },
        specialInstructions: {
            type: DataTypes.TEXT,
        },
    });

    Order.associate = (models) => {
        Order.belongsTo(models.User, { foreignKey: 'userId' });
        Order.hasMany(models.OrderItem, { foreignKey: 'orderId' });
    };

    return Order;
};
