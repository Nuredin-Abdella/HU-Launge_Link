module.exports = (sequelize, DataTypes) => {
    const Reservation = sequelize.define('Reservation', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        startTime: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        endTime: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('pending', 'confirmed', 'cancelled', 'completed'),
            defaultValue: 'pending',
        },
        purpose: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        attendees: {
            type: DataTypes.INTEGER,
            defaultValue: 1,
        },
    });

    Reservation.associate = (models) => {
        Reservation.belongsTo(models.User, { foreignKey: 'userId' });
        Reservation.belongsTo(models.Lounge, { foreignKey: 'loungeId' });
    };

    return Reservation;
};
