module.exports = (sequelize, DataTypes) => {
    const Event = sequelize.define('Event', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
        },
        startTime: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        endTime: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        location: {
            type: DataTypes.STRING,
        },
        maxAttendees: {
            type: DataTypes.INTEGER,
        },
        isPublic: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
    });

    Event.associate = (models) => {
        Event.belongsTo(models.User, { foreignKey: 'organizerId', as: 'organizer' });
        Event.belongsTo(models.Lounge, { foreignKey: 'loungeId' });
        Event.belongsToMany(models.User, {
            through: 'EventAttendees',
            as: 'attendees',
        });
    };

    return Event;
};
